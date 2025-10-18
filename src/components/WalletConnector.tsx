// src/components/WalletConnector.tsx
import React, { useState } from 'react';
import { type Eip1193Provider } from 'ethers';
import type { EIP6963ProviderDetail, EIP6963ProviderInfo } from '../types/eip6963.d';
import { useEip6963Providers } from '../hooks/useEip6963Providers';
import TokenTransfer from './TokenTransfer';

interface WalletState {
  account: string;
  provider: Eip1193Provider | null;
  selectedWalletInfo: EIP6963ProviderInfo | null;
}

const WalletConnector: React.FC = () => {
  const providers = useEip6963Providers();
  const [walletState, setWalletState] = useState<WalletState>({
    account: '',
    provider: null,
    selectedWalletInfo: null,
  });

  const connectWallet = async (detail: EIP6963ProviderDetail) => {
    try {
      const { provider, info } = detail;
      // 'eth_requestAccounts' 요청을 통해 사용자에게 지갑 연결 요청
      const accounts = await provider.request({ method: 'eth_requestAccounts' }) as string[];

      if (accounts.length > 0) {
        setWalletState({
          account: accounts[0],
          provider: provider,
          selectedWalletInfo: info,
        });
      }
    } catch (error) {
      console.error('지갑 연결 오류:', error);
    }
  };

  return (
    <div>
      <h2>지갑 연결 (EIP-6963)</h2>
      {walletState.account ? (
        <div>
          <p>연결된 지갑: {walletState.selectedWalletInfo?.name} ({walletState.selectedWalletInfo?.uuid})</p>
          <p>계정 주소: {walletState.account}</p>
          {/* 4단계: 토큰 전송 컴포넌트 (아래에서 구현) */}
          {walletState.provider && walletState.account && (
            <TokenTransfer senderAddress={walletState.account} provider={walletState.provider} />
          )}
        </div>
      ) : (
        <div>
          {providers.length === 0 ? (
            <p>EIP-6963 호환 지갑을 찾을 수 없습니다.</p>
          ) : (
            <ul>
              {providers.map((detail) => (
                <li key={detail.info.uuid}>
                  <img src={detail.info.icon} alt={detail.info.name} style={{ width: 24, height: 24, marginRight: 8 }} />
                  {detail.info.name}
                  <button onClick={() => connectWallet(detail)}>연결</button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
};

export default WalletConnector;