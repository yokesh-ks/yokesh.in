// Cuts the person out of a photo with macOS Vision (on-device, no download).
// Usage: swift cutout.swift <input.jpg> <output.png>
import CoreImage
import Foundation
import Vision

let args = CommandLine.arguments
let handler = VNImageRequestHandler(url: URL(fileURLWithPath: args[1]))
let request = VNGenerateForegroundInstanceMaskRequest()
try handler.perform([request])
guard let result = request.results?.first else { fatalError("No subject found") }
let buffer = try result.generateMaskedImage(
    ofInstances: result.allInstances, from: handler, croppedToInstancesExtent: false)
try CIContext().writePNGRepresentation(
    of: CIImage(cvPixelBuffer: buffer), to: URL(fileURLWithPath: args[2]),
    format: .RGBA8, colorSpace: CGColorSpace(name: CGColorSpace.sRGB)!)
