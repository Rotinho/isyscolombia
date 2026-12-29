// Abre cada HTML fuera de pantalla y lo guarda como PNG. Uso: swift snap.swift trabajos.json
import AppKit
import WebKit

struct Job: Decodable { let html: String; let width: Double; let height: Double; let out: String }

let jobs = try! JSONDecoder().decode(
  [Job].self, from: Data(contentsOf: URL(fileURLWithPath: CommandLine.arguments[1])))
let app = NSApplication.shared
let scale = Double(NSScreen.main?.backingScaleFactor ?? 2)

func render(_ index: Int) {
  guard index < jobs.count else { exit(0) }
  let job = jobs[index]
  let view = WKWebView(frame: NSRect(x: 0, y: 0, width: job.width, height: job.height))
  view.setValue(false, forKey: "drawsBackground")
  let file = URL(fileURLWithPath: job.html)
  view.loadFileURL(file, allowingReadAccessTo: file.deletingLastPathComponent())
  DispatchQueue.main.asyncAfter(deadline: .now() + 1.5) {
    let config = WKSnapshotConfiguration()
    config.snapshotWidth = NSNumber(value: job.width / scale)
    view.takeSnapshot(with: config) { image, error in
      guard let tiff = image?.tiffRepresentation, let rep = NSBitmapImageRep(data: tiff),
        let png = rep.representation(using: .png, properties: [:])
      else {
        print("No se pudo capturar \(job.out): \(String(describing: error))")
        exit(1)
      }
      try! png.write(to: URL(fileURLWithPath: job.out))
      render(index + 1)
    }
  }
}

render(0)
app.run()
