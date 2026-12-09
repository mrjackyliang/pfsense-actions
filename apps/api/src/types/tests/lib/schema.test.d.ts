import type { ZodSafeParseResult } from 'zod';

/**
 * Tests - Lib - Schema.
 *
 * @since 2.2.3
 */
export type Tests_Lib_Schema_FieldMessage = string;

export type Tests_Lib_Schema_FieldMessages = Tests_Lib_Schema_FieldMessage[];

export type Tests_Lib_Schema_Base_AdminWebauthnRpName = string;

export type Tests_Lib_Schema_Base_DataDirectory = string;

export type Tests_Lib_Schema_Base_DatabaseDirectory = string;

export type Tests_Lib_Schema_Base_InstallationKeyFile = string;

export type Tests_Lib_Schema_Base = {
  adminWebauthnRpName: Tests_Lib_Schema_Base_AdminWebauthnRpName;
  dataDirectory: Tests_Lib_Schema_Base_DataDirectory;
  databaseDirectory: Tests_Lib_Schema_Base_DatabaseDirectory;
  installationKeyFile: Tests_Lib_Schema_Base_InstallationKeyFile;
};

/**
 * Tests - Lib - Schema - Get Messages.
 *
 * @since 2.2.3
 */
export type Tests_Lib_Schema_GetMessages_Result = ZodSafeParseResult<unknown>;

export type Tests_Lib_Schema_GetMessages_Returns = string[];
