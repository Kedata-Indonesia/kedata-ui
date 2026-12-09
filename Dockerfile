# syntax=docker/dockerfile:1

FROM node:22-bookworm-slim

ENV NEXT_TELEMETRY_DISABLED=1
ENV PNPM_HOME=/pnpm
ENV PATH=$PNPM_HOME:$PATH

RUN npm install -g pnpm@11.22.0

WORKDIR /app

# Monorepo context: website reads ../packages + ../.storybook at runtime,
# so the whole repo has to be in the image (see .dockerignore for exclusions).
COPY . .

# --ignore-scripts: root `prepare` runs `lefthook install`, which fails without
# a .git dir (excluded from the build context). No dependency needs a build
# script (no `requiresBuild` in the lockfile). Generators run explicitly below.
RUN --mount=type=cache,id=pnpm-store,target=/pnpm/store \
    pnpm install --frozen-lockfile --ignore-scripts --store-dir /pnpm/store

RUN pnpm --dir website exec panda codegen

# NEXT_PUBLIC_* values are inlined into the client bundle at build time.
ARG NEXT_PUBLIC_URL=http://localhost:3000
ENV NEXT_PUBLIC_URL=$NEXT_PUBLIC_URL

RUN NODE_OPTIONS=--max-old-space-size=4096 pnpm --filter @kedataindo/react build \
 && NODE_OPTIONS=--max-old-space-size=4096 pnpm --dir website build \
 && rm -rf website/.next/cache

EXPOSE 3000

HEALTHCHECK --interval=15s --timeout=5s --start-period=60s --retries=5 \
    CMD node -e "fetch('http://127.0.0.1:3000/').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"

# App dir must be passed explicitly: WORKDIR is the repo root, not website/.
# Direct node bin: `pnpm exec` would eat `-p` (its own --parallel flag).
CMD ["node", "website/node_modules/next/dist/bin/next", "start", "website", "-H", "0.0.0.0", "-p", "3000"]
