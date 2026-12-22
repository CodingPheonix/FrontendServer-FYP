import { describe, it, expect, vi } from 'vitest';
import { buildGoogleCallbackUrl, requestGoogleSignIn } from '../src/utils/auth-client';

describe('Google OAuth client helpers', () => {
  describe('buildGoogleCallbackUrl', () => {
    it('builds an absolute callback URL with leading slash normalization', () => {
      expect(buildGoogleCallbackUrl('/plantscan', 'https://flora.iamsayan.com/')).toBe(
        'https://flora.iamsayan.com/plantscan'
      );
      expect(buildGoogleCallbackUrl('plantscan', 'http://localhost:5173')).toBe(
        'http://localhost:5173/plantscan'
      );
    });
  });

  describe('requestGoogleSignIn', () => {
    it('calls Better Auth signIn.social with provider google and absolute callbackURL', async () => {
      const mockSocial = vi.fn().mockResolvedValue({ data: { url: 'https://accounts.google.com' }, error: null });

      const result = await requestGoogleSignIn('/plantscan', mockSocial, 'https://flora.iamsayan.com');

      expect(result).toEqual({ success: true });
      expect(mockSocial).toHaveBeenCalledWith({
        provider: 'google',
        callbackURL: 'https://flora.iamsayan.com/plantscan',
      });
    });

    it('returns error message when Better Auth returns an error object', async () => {
      const mockSocial = vi.fn().mockResolvedValue({
        data: null,
        error: { message: 'OAuth provider disabled' },
      });

      const result = await requestGoogleSignIn('/plantscan', mockSocial, 'https://flora.iamsayan.com');

      expect(result).toEqual({ success: false, error: 'OAuth provider disabled' });
    });

    it('handles thrown exceptions gracefully', async () => {
      const mockSocial = vi.fn().mockRejectedValue(new Error('Network offline'));

      const result = await requestGoogleSignIn('/plantscan', mockSocial, 'https://flora.iamsayan.com');

      expect(result).toEqual({ success: false, error: 'Network offline' });
    });
  });
});
