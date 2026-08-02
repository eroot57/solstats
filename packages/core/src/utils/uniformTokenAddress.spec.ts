describe('uniformTokenAddress', () => {
  it('should export uniformSolanaTokenAddress', async () => {
    const { uniformSolanaTokenAddress } = await import('./uniformTokenAddress');
    expect(uniformSolanaTokenAddress('11111111111111111111111111111111')).toBe(
      '11111111111111111111111111111111'
    );
  });
});
