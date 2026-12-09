# Docker Compose (website)

Tanggal: 2026-12-09 Status: **terverifikasi** — image di-build dan stack dijalankan via `podman` (Docker CLI tidak
terpasang di server ini).

Website statis + beberapa route dinamis; tidak butuh database. Fitur auth/DB yang dulu ada sudah dihapus dari repo
(lihat catatan di bagian akhir).

## File

| File                        | Isi                                                                                                                                                                             |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Dockerfile` (root)         | node:22-bookworm-slim, pnpm 11.22.0, install `--frozen-lockfile --ignore-scripts`, `panda codegen`, build `@kedataindo/react` lalu `next build`, `next start` di `0.0.0.0:3000` |
| `docker-compose.yml` (root) | satu service `web` (build dari root)                                                                                                                                            |
| `.env.example` (root)       | template env; copy ke `.env`                                                                                                                                                    |
| `.dockerignore`             | buang `node_modules`, `**/dist`, `**/.next`, `**/.velite`, `website/styled-system`, `.git`, `.env*`                                                                             |

Build context harus root repo, karena website membaca file di luar direktorinya:

- `website/src/lib/example-utils.ts` / `components/example.tsx`: `../packages/<fw>/...`
- `website/src/components/navigation/sidebar-container.tsx`: versi dari `../packages/<fw>/package.json`
- `website/next.config.mjs`: alias `styles` → `../.storybook/modules`, `@examples` →
  `../packages/react/src/{components,providers}`

## Pemakaian (di laptop, butuh Docker)

```bash
git clone <repo> && cd kedata-ui   # atau rsync dari server
cp .env.example .env
docker compose up --build
```

Buka `http://localhost:3000`.

- Build pertama lama (install monorepo + `next build` ~100 halaman).
- `NEXT_PUBLIC_URL` adalah build arg: ganti host/port mengharuskan rebuild, karena nilainya di-inline ke bundle client.

## Audit & verifikasi (2026-12-09)

Defect yang ditemukan dan diperbaiki:

1. **`pnpm install` selalu gagal di container.** Root `prepare` = `lefthook install`; tanpa `.git` (di-exclude dari
   context) perintah itu exit 1. Fix: `--ignore-scripts` + `panda codegen` eksplisit. Aman karena `pnpm-lock.yaml` tidak
   punya `requiresBuild`.
2. **`pnpm config set store-dir --global` exit 1** (ditemukan saat build nyata):
   `global bin directory "/root/.local/share/pnpm/bin" is not in PATH`. Fix: `PNPM_HOME=/pnpm` masuk `PATH`, store
   diarahkan lewat flag `--store-dir /pnpm/store`.
3. **CMD salah direktori app.** `WORKDIR` = root repo, jadi `next start` mencari `/app/.next` (build ada di
   `/app/website/.next`) → `Could not find a production build`. Fix: `next start website -H 0.0.0.0 -p 3000`.
4. **`pnpm exec next start -p 3000` berisiko.** `-p` adalah flag `pnpm exec` (`--parallel`). Fix: panggil bin langsung
   lewat `node`.
5. **Image mengangkut `.next/cache`** (~1.8 GB di host). Fix: `rm -rf website/.next/cache` setelah build.

Dibiarkan sengaja:

- Container jalan sebagai `root`. Non-root butuh `chown -R /app` (node_modules ~2.7 GB) yang menggandakan layer. Revisi
  bila dipublikasikan.
- `HEALTHCHECK` Dockerfile adalah fitur Docker; buildah/podman dengan format OCI default membuangnya dari config image.
  Docker tetap menyimpannya. Kalau memakai podman: `podman build --format docker`.

Hasil verifikasi:

- `podman build` → exit 0, image ~3.0 GB.
- `podman-compose up -d` (mode produksi, CMD sama dengan image) → ready ~1.5 s, `GET /`, `/docs/components/accordion`,
  `/docs/components/select`, `/showcase`, `/blog`, `/api/types/react`, `/api/search?q=accordion`, `/api/docs` → 200.
- `pnpm install --frozen-lockfile --ignore-scripts` di host → "Already up to date" (lockfile sinkron).
- Build context hanya ~60 MB (`.dockerignore` bekerja).

Catatan host uji: storage podman default ada di root fs yang tinggal ~7 GB (`no space left on device`), jadi uji memakai
`podman --root /mnt/external-data/podman/storage`. Bukan masalah Dockerfile.

## Yang tetap tidak jalan tanpa env tambahan

- `/examples/*` → 404 tanpa `ARK_PLUS_URL` + `ARK_PLUS_API_KEY` (layanan eksternal). Sama seperti `pnpm dev` di host.
- Form kontak butuh `FRESHDESK_DOMAIN`, `FRESHDESK_API_KEY`, `SLACK_WEBHOOK_URL` (opsional; tanpa itu action gagal,
  halaman tetap 200).

## Auth & database dihapus

`better-auth`, route `/api/auth/*`, halaman `/auth/signin`, komponen auth, dan service `db` dihapus dari repo pada
2026-12-09 (fitur berbayar tidak dipakai). Konsekuensinya: compose tidak lagi punya Postgres, `.env.example` tidak lagi
punya `BETTER_AUTH_SECRET`/`AUTH_DATABASE_URL`, dan tabel `user`/`session` dsb. tidak dibuat.
`npm view @kedataindo/svelte` juga 404, jadi konten tipe svelte ikut dibuang.
