import { describe, it, expect, vi } from 'vitest';
import {
  OUT_OF_SCOPE_MESSAGE,
  resolveVideoDetectionEnabled,
  toBase64Frame,
  validateVisualIdentification,
} from '../src/utils/videoFrame';
import { createVisionIdentificationTools } from '../src/GeminiAdapter/VisionDetectionClient';

describe('Video Detection Helpers & Vision Identification Tools', () => {
  describe('resolveVideoDetectionEnabled', () => {
    it('enables video detection when frontend or backend env is true', () => {
      expect(resolveVideoDetectionEnabled('true')).toBe(true);
      expect(resolveVideoDetectionEnabled(undefined, { videoDetection: true, rawDefined: true })).toBe(true);
    });

    it('uses classic form when env is false or missing', () => {
      expect(resolveVideoDetectionEnabled('false', { videoDetection: true, rawDefined: true })).toBe(false);
      expect(resolveVideoDetectionEnabled(undefined, { videoDetection: false, rawDefined: true })).toBe(false);
      expect(resolveVideoDetectionEnabled(undefined, undefined)).toBe(false);
    });
  });

  describe('toBase64Frame', () => {
    it('strips JPEG data URL prefix and preserves base64 string compatibility with wrapper toString', () => {
      const encoded = toBase64Frame('data:image/jpeg;base64,SGVsbG8=');
      expect(encoded).toBe('SGVsbG8=');
      expect((encoded as any).toString('base64')).toBe('SGVsbG8=');
    });

    it('encodes Uint8Array and ArrayBuffer into base64 strings', () => {
      const bytes = new Uint8Array([72, 101, 108, 108, 111]);
      expect(toBase64Frame(bytes)).toBe('SGVsbG8=');
      expect(toBase64Frame(bytes.buffer)).toBe('SGVsbG8=');
    });
  });

  describe('validateVisualIdentification', () => {
    it('accepts Potato with Early Blight or Late Blight (case-insensitive)', () => {
      expect(
        validateVisualIdentification({
          identified: true,
          plantName: ' potato ',
          diseaseName: 'early blight',
        })
      ).toEqual({
        accepted: true,
        plantName: 'Potato',
        diseaseName: 'Early Blight',
        message: 'Identified Potato with Early Blight.',
      });

      expect(
        validateVisualIdentification({
          identified: true,
          plantName: 'Potato',
          diseaseName: 'LATE_BLIGHT',
        })
      ).toEqual({
        accepted: true,
        plantName: 'Potato',
        diseaseName: 'Late Blight',
        message: 'Identified Potato with Late Blight.',
      });
    });

    it('rejects any other plant or any other disease as out of scope', () => {
      const otherPlant = validateVisualIdentification({
        identified: true,
        plantName: 'Tomato',
        diseaseName: 'Early Blight',
      });
      expect(otherPlant.accepted).toBe(false);
      expect(otherPlant.message).toBe(OUT_OF_SCOPE_MESSAGE);

      const otherDisease = validateVisualIdentification({
        identified: true,
        plantName: 'Potato',
        diseaseName: 'Powdery Mildew',
      });
      expect(otherDisease.accepted).toBe(false);
      expect(otherDisease.message).toBe(OUT_OF_SCOPE_MESSAGE);

      const explicitOutOfScope = validateVisualIdentification({
        identified: false,
        plantName: 'Unknown',
        diseaseName: 'Out of scope',
        reason: 'Not identified and currently out of scope.',
      });
      expect(explicitOutOfScope.accepted).toBe(false);
      expect(explicitOutOfScope.message).toBe('Not identified and currently out of scope.');
    });
  });

  describe('createVisionIdentificationTools', () => {
    it('invokes onIdentified when Potato Early Blight is submitted', async () => {
      const onIdentified = vi.fn();
      const onOutOfScope = vi.fn();

      const [tool] = createVisionIdentificationTools({ onIdentified, onOutOfScope });
      const res = await tool.handler({
        identified: true,
        plantName: 'Potato',
        diseaseName: 'Early Blight',
      });

      expect(onIdentified).toHaveBeenCalledWith('Potato', 'Early Blight');
      expect(onOutOfScope).not.toHaveBeenCalled();
      expect(res).toEqual({
        status: 'accepted',
        identified: true,
        plantName: 'Potato',
        diseaseName: 'Early Blight',
        message: 'Identified Potato with Early Blight.',
      });
    });

    it('invokes onOutOfScope and blocks session creation for out-of-scope inputs', async () => {
      const onIdentified = vi.fn();
      const onOutOfScope = vi.fn();

      const [tool] = createVisionIdentificationTools({ onIdentified, onOutOfScope });
      const res = await tool.handler({
        identified: true,
        plantName: 'Tomato',
        diseaseName: 'Late Blight',
      });

      expect(onIdentified).not.toHaveBeenCalled();
      expect(onOutOfScope).toHaveBeenCalledWith(OUT_OF_SCOPE_MESSAGE);
      expect(res).toEqual({
        status: 'out_of_scope',
        identified: false,
        message: OUT_OF_SCOPE_MESSAGE,
      });
    });
  });
});
