import { describe, expect, it, vi } from "vitest";
import { HostMicrophoneRecorder } from "./HostMicrophoneRecorder.js";

describe("HostMicrophoneRecorder", () => {
	it("retries timed-out probes instead of caching host voice input as permanently unavailable", async () => {
		let calls = 0;
		const probeDevices = vi.fn(async () => {
			calls += 1;
			if (calls === 1) {
				return await new Promise<string>(() => {
					// Intentionally unresolved to simulate a wedged ffmpeg device probe.
				});
			}

			return `
[AVFoundation input device @ 0x0] AVFoundation audio devices:
[AVFoundation input device @ 0x0] [0] Built-in Microphone
			`;
		});
		const recorder = new HostMicrophoneRecorder({
			platform: "darwin",
			probeDevices,
			probeTimeoutMs: 10,
		});

		await expect(recorder.getAvailability()).resolves.toMatchObject({
			available: false,
			reason: "Agent FM timed out probing host microphone devices.",
			backend: "unavailable",
		});
		expect(probeDevices).toHaveBeenCalledTimes(1);

		await expect(recorder.getAvailability()).resolves.toMatchObject({
			available: true,
			backend: "ffmpeg_avfoundation",
			deviceIndex: 0,
			deviceName: "Built-in Microphone",
		});
		expect(probeDevices).toHaveBeenCalledTimes(2);

		await expect(recorder.getAvailability()).resolves.toMatchObject({
			available: true,
			deviceName: "Built-in Microphone",
		});
		expect(probeDevices).toHaveBeenCalledTimes(2);
	});

	it("still reports microphone availability when the probe succeeds quickly", async () => {
		const recorder = new HostMicrophoneRecorder({
			platform: "darwin",
			probeDevices: async () => `
[AVFoundation input device @ 0x0] AVFoundation audio devices:
[AVFoundation input device @ 0x0] [0] Built-in Microphone
			`,
			probeTimeoutMs: 10,
		});

		await expect(recorder.getAvailability()).resolves.toMatchObject({
			available: true,
			backend: "ffmpeg_avfoundation",
			deviceIndex: 0,
			deviceName: "Built-in Microphone",
		});
	});
});
