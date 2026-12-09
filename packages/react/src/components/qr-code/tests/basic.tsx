import { QrCode } from '@kedataindo/react/qr-code'

export const ComponentUnderTest = () => {
  return (
    <QrCode.Root value="http://github.com/Kedata-Indonesia/kedata-ui" encoding={{ ecc: 'H' }}>
      <QrCode.Frame>
        <QrCode.Pattern />
      </QrCode.Frame>
      <QrCode.Overlay>
        <img src="https://github.com/Kedata-Indonesia/kedata-ui/icon-192.png" alt="" />
      </QrCode.Overlay>
      <QrCode.DownloadTrigger fileName="qr-code.png" mimeType="image/png">
        Download
      </QrCode.DownloadTrigger>
    </QrCode.Root>
  )
}
