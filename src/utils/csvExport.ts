import type { PlayerInfo } from '../types/game.types';

// CSV 문자열 생성
export function generateCSV(data: PlayerInfo[]): string {
  const headers = ['이름', '연락처', '완료시간', '남은시간(초)'];

  const rows = data.map((item) => {
    // 완료 시간 포맷팅 (한국 시간)
    const completedDate = new Date(item.completedAt);
    const formattedDate = completedDate.toLocaleString('ko-KR', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });

    return [
      item.name,
      item.phone,
      formattedDate,
      (item.timeRemaining / 1000).toFixed(1),
    ];
  });

  // CSV 형식으로 변환 (쉼표가 포함될 수 있으므로 따옴표로 감싸기)
  const csvContent = [
    headers.join(','),
    ...rows.map((row) => row.map((cell) => `"${cell}"`).join(',')),
  ].join('\n');

  return csvContent;
}

// CSV 파일 다운로드
export function downloadCSV(
  data: PlayerInfo[],
  filename = 'event-participants.csv'
): void {
  if (data.length === 0) {
    alert('다운로드할 참여자 데이터가 없습니다.');
    return;
  }

  const csv = generateCSV(data);

  // BOM 추가 (Excel에서 한글 깨짐 방지)
  const bom = '\uFEFF';
  const blob = new Blob([bom + csv], { type: 'text/csv;charset=utf-8;' });

  // 다운로드 링크 생성
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;

  // 클릭하여 다운로드
  document.body.appendChild(link);
  link.click();

  // 정리
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

// 날짜 포함 파일명 생성
export function generateFilename(): string {
  const now = new Date();
  const dateStr = now
    .toLocaleDateString('ko-KR', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    })
    .replace(/\. /g, '-')
    .replace('.', '');

  return `햄구이벤트-참여자-${dateStr}.csv`;
}
