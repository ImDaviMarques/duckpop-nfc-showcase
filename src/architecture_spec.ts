/**
 * Public architectural domain contracts for Duck Pop (Phygital 3D + NFC Platform).
 * Production implementation is maintained in a private repository.
 */

export type EditionRarity = 'common' | 'rare' | 'epic' | 'legendary' | 'limited';

export interface CollectibleEditionSpec {
  readonly editionId: string;
  readonly slug: string;
  readonly name: string;
  readonly rarity: EditionRarity;
  readonly model3dAssetPath: string;
  readonly maxSupply: number | null;
}

export interface NfcCollectibleUnitSpec {
  readonly unitId: string;
  readonly editionId: string;
  readonly nfcUidHash: string;
  readonly ownerUserId: string | null;
  readonly claimedAtIso: string | null;
}

export interface NfcClaimVerificationPort {
  verifyAndClaimTag(params: {
    nfcPayload: string;
    collectorUserId: string;
  }): Promise<{
    verified: boolean;
    unit: NfcCollectibleUnitSpec;
    edition: CollectibleEditionSpec;
  }>;
}
