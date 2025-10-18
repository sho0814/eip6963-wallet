// src/components/TokenTransfer.tsx
import React, { useState } from 'react';
import { BrowserProvider, Contract, type Eip1193Provider, parseUnits } from 'ethers';

// 예시 ERC-20 ABI (transfer 함수만 포함)
const ERC20_ABI = [
  "function transfer(address to, uint256 amount) returns (bool)",
  "function symbol() view returns (string)",
  "function decimals() view returns (uint8)",
];

interface TokenTransferProps {
  senderAddress: string;
  provider: Eip1193Provider;
}

const TokenTransfer: React.FC<TokenTransferProps> = ({ senderAddress, provider }) => {
  const [recipient, setRecipient] = useState('');
  const [amount, setAmount] = useState('');
  const [tokenAddress, setTokenAddress] = useState('0x...'); // ERC-20 토큰 컨트랙트 주소
  const [transactionHash, setTransactionHash] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleTransfer = async () => {
    if (!recipient || !amount || !tokenAddress) {
      setError('모든 필드를 채워주세요.');
      return;
    }
    
    setLoading(true);
    setError('');
    setTransactionHash('');

    try {
      // 1. Ethers.js의 BrowserProvider를 생성
      const ethersProvider = new BrowserProvider(provider);
      
      // 2. Signer 가져오기 (실제 트랜잭션 서명을 위해 필요)
      const signer = await ethersProvider.getSigner();

      // 3. ERC-20 컨트랙트 객체 생성
      const tokenContract = new Contract(tokenAddress, ERC20_ABI, signer);

      // 4. 토큰의 소수점 자릿수(decimals)를 확인 (선택 사항, 필수 아님)
      // 실제 구현에서는 이 값을 미리 알거나, 한 번 호출 후 캐싱하는 것이 좋습니다.
      // const decimals = await tokenContract.decimals(); 
      const decimals = 18; // 예시로 18을 사용
      
      // 5. 전송할 금액을 wei 단위로 변환
      const amountToSend = parseUnits(amount, decimals);
      
      // 6. transfer 트랜잭션 호출
      const tx = await tokenContract.transfer(recipient, amountToSend);

      // 7. 트랜잭션이 블록에 포함될 때까지 대기
      const receipt = await tx.wait();

      setTransactionHash(receipt.hash);
      alert('토큰 전송 성공!');

    } catch (err) {
      console.error('토큰 전송 오류:', err);
      // MetaMask 거절, 가스 부족, 컨트랙트 오류 등
      setError('토큰 전송 중 오류 발생. 콘솔을 확인하세요.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ marginTop: '20px', border: '1px solid #ccc', padding: '15px' }}>
      <h3>ERC-20 토큰 전송</h3>
      <p>보내는 주소: {senderAddress}</p>
      
      <div>
        <label>
          토큰 주소:
          <input
            type="text"
            value={tokenAddress}
            onChange={(e) => setTokenAddress(e.target.value)}
            placeholder="ERC-20 Contract Address"
          />
        </label>
      </div>

      <div>
        <label>
          받는 주소:
          <input
            type="text"
            value={recipient}
            onChange={(e) => setRecipient(e.target.value)}
            placeholder="Recipient Address (0x...)"
          />
        </label>
      </div>

      <div>
        <label>
          전송 금액:
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Amount"
          />
        </label>
      </div>
      
      <button onClick={handleTransfer} disabled={loading}>
        {loading ? '전송 중...' : '토큰 전송'}
      </button>

      {error && <p style={{ color: 'red' }}>오류: {error}</p>}
      {transactionHash && <p>트랜잭션 해시: <a href={`https://etherscan.io/tx/${transactionHash}`} target="_blank" rel="noopener noreferrer">{transactionHash.substring(0, 10)}...</a></p>}
    </div>
  );
};

export default TokenTransfer;