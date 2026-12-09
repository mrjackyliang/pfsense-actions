import {
  describe,
  expect,
  it,
} from 'vitest';

import {
  connectionUpdate,
  env,
  passkeyRegistrationStart,
  passwordChange,
  passwordConfirmation,
  personalAccessTokenIdentifier,
  setupClaim,
  signIn,
  signInSecondFactor,
  tokenCreate,
  totpEnable,
  usernameChange,
  wakeOnLan,
} from '@/lib/schema.js';

import type {
  Tests_Lib_Schema_Base,
  Tests_Lib_Schema_FieldMessages,
  Tests_Lib_Schema_GetMessages_Result,
  Tests_Lib_Schema_GetMessages_Returns,
} from '@/types/tests/lib/schema.test.d.ts';

/**
 * Tests - Lib - Schema - Get Messages.
 *
 * Lists the message of every issue a parse produced, in order.
 *
 * @param {Tests_Lib_Schema_GetMessages_Result} result - Result.
 *
 * @returns {Tests_Lib_Schema_GetMessages_Returns}
 *
 * @since 2.2.3
 */
function getMessages(result: Tests_Lib_Schema_GetMessages_Result): Tests_Lib_Schema_GetMessages_Returns {
  return (result.success === true) ? [] : result.error.issues.map((issue) => issue.message);
}

describe('request schemas', () => {
  it('asks for each missing setup and sign-in field by name', () => {
    expect(getMessages(setupClaim.safeParse({}))).toEqual([
      'Enter the setup code from the container log.',
      'Use at least 12 characters.',
      'Enter a username.',
    ]);

    expect(getMessages(signIn.safeParse({}))).toEqual([
      'Enter your password.',
      'Enter your username.',
    ]);

    expect(getMessages(signInSecondFactor.safeParse({
      challenge: 'A'.repeat(43),
    }))).toEqual(['Enter the code from your authenticator app, or a recovery code.']);

    expect(getMessages(totpEnable.safeParse({}))).toEqual(['Enter the 6-digit code from your app.']);

    expect(getMessages(passwordConfirmation.safeParse({}))).toEqual(['Enter your password.']);

    expect(getMessages(passwordChange.safeParse({}))).toEqual([
      'Enter your current password.',
      'Use at least 12 characters.',
    ]);

    expect(getMessages(passkeyRegistrationStart.safeParse({
      password: 'fixture admin password',
    }))).toEqual(['Name this passkey.']);

    expect(getMessages(personalAccessTokenIdentifier.safeParse(undefined))).toEqual(['Enter a token identifier.']);

    return;
  });

  it('keeps the friendly missing-field message off values of the wrong type', () => {
    const fieldMessages: Tests_Lib_Schema_FieldMessages = [
      ...getMessages(setupClaim.safeParse({
        claimCode: 12345,
        password: 12345,
        username: 12345,
      })),
      ...getMessages(signIn.safeParse({
        password: false,
        username: false,
      })),
      ...getMessages(usernameChange.safeParse({
        password: 12345,
        username: 12345,
      })),
      ...getMessages(totpEnable.safeParse({
        code: 123456,
      })),
      ...getMessages(passwordChange.safeParse({
        currentPassword: 1,
        newPassword: 1,
      })),
      ...getMessages(passkeyRegistrationStart.safeParse({
        name: 1,
        password: 'fixture admin password',
      })),
      ...getMessages(signInSecondFactor.safeParse({
        challenge: 'A'.repeat(43),
        code: 1,
      })),
      ...getMessages(personalAccessTokenIdentifier.safeParse(1)),
    ];

    expect(fieldMessages).toHaveLength(13);

    expect(fieldMessages.every((message) => message.startsWith('Invalid input: expected string, received '))).toBe(true);

    return;
  });

  it('tells a missing pfSense address apart from a malformed one', () => {
    expect(getMessages(connectionUpdate.safeParse({
      credentialType: 'password',
      pfsenseSshPort: 22,
    }))).toEqual([
      'Enter the pfSense IP address.',
      'Enter the SSH username.',
    ]);

    expect(getMessages(connectionUpdate.safeParse({
      credentialType: 'password',
      pfsenseSshIp: '192.0.2.300',
      pfsenseSshPort: 22,
      pfsenseUsername: 7,
    }))).toEqual([
      'Enter an IPv4 or IPv6 address.',
      expect.stringContaining('expected string'),
    ]);

    expect(connectionUpdate.safeParse({
      credentialType: 'privateKey',
      pfsenseSshIp: '2001:db8::1',
      pfsenseSshPort: 22,
      pfsenseUsername: 'admin',
    }).success).toBe(true);

    return;
  });

  it('accepts token expiry dates only in the future and each scope only once', () => {
    expect(getMessages(tokenCreate.safeParse({
      expiresAt: '2000-01-01T00:00:00Z',
      name: 'Dashboard',
      scopes: ['pfsense:read'],
    }))).toEqual(['Choose an expiration date in the future.']);

    expect(getMessages(tokenCreate.safeParse({
      expiresAt: 'next week',
      name: 'Dashboard',
      scopes: [
        'pfsense:read',
        'pfsense:read',
      ],
    }))).toEqual([
      'Use an ISO 8601 date and time with a time zone, like 2030-01-01T00:00:00Z.',
      'Choose each scope only once.',
    ]);

    expect(tokenCreate.safeParse({
      expiresAt: '2999-01-01T00:00:00+02:00',
      name: 'Dashboard',
      scopes: [
        'pfsense:read',
        'wol:execute',
      ],
    }).success).toBe(true);

    return;
  });

  it('accepts a MAC address in one letter case only', () => {
    expect(wakeOnLan.safeParse({
      broadcastAddress: '192.0.2.255',
      macAddress: 'aa:bb:cc:dd:ee:ff',
    }).success).toBe(true);

    expect(wakeOnLan.safeParse({
      broadcastAddress: '192.0.2.255',
      macAddress: 'AA:BB:CC:DD:EE:FF',
    }).success).toBe(true);

    expect(getMessages(wakeOnLan.safeParse({
      broadcastAddress: '192.0.2.255',
      macAddress: 'Aa:bb:cc:dd:ee:ff',
    }))).toEqual(['Enter a MAC address such as 00:11:22:33:44:55, in all lowercase or all uppercase.']);

    return;
  });

  return;
});

describe('environment schema', () => {
  it('needs every pfSense SSH setting together, or none of them', () => {
    const base: Tests_Lib_Schema_Base = {
      adminWebauthnRpName: 'pfSense Actions',
      dataDirectory: '/data',
      databaseDirectory: '/data/database',
      installationKeyFile: '/data/keys/installation.key',
    };

    expect(env.safeParse(base).success).toBe(true);

    expect(env.safeParse({
      ...base,
      pfsensePassword: 'fixture-password',
      pfsenseSshIp: '192.0.2.1',
      pfsenseSshPort: '22',
      pfsenseUsername: 'admin',
    })).toEqual(expect.objectContaining({
      data: expect.objectContaining({
        pfsenseSshPort: 22,
      }),
      success: true,
    }));

    expect(env.safeParse({
      ...base,
      pfsensePrivateKey: 'fixture-private-key',
      pfsenseSshIp: '192.0.2.1',
      pfsenseUsername: 'admin',
    }).success).toBe(true);

    for (const partial of [
      {
        pfsenseSshIp: '192.0.2.1',
      },
      {
        pfsenseSshIp: '192.0.2.1',
        pfsenseUsername: 'admin',
      },
      {
        pfsensePassword: 'fixture-password',
        pfsenseUsername: 'admin',
      },
      {
        pfsensePrivateKey: 'fixture-private-key',
      },
    ]) {
      expect(getMessages(env.safeParse({
        ...base,
        ...partial,
      }))).toEqual(['Set "PFSENSE_SSH_IP", "PFSENSE_USERNAME", and "PFSENSE_PASSWORD" or "PFSENSE_PRIVATE_KEY" together, or leave all of them unset']);
    }

    return;
  });

  return;
});
