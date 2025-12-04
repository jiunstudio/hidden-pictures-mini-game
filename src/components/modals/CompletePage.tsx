import { Button } from '../ui/Button';
import { downloadCSV, generateFilename } from '../../utils/csvExport';
import { getParticipants, getParticipantCount } from '../../utils/storage';

interface CompletePageProps {
  onPlayAgain: () => void;
}

export function CompletePage({ onPlayAgain }: CompletePageProps) {
  const participantCount = getParticipantCount();

  const handleExportCSV = () => {
    const participants = getParticipants();
    const filename = generateFilename();
    downloadCSV(participants, filename);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-green-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-2xl p-8 text-center">
        {/* 축하 아이콘 */}
        <div className="text-7xl mb-4 animate-bounce">🎊</div>

        {/* 제목 */}
        <h1 className="text-2xl font-bold text-green-600 mb-2">
          이벤트 참여 완료!
        </h1>

        {/* 메시지 */}
        <p className="text-gray-600 mb-6">
          참여해 주셔서 감사합니다.
          <br />
          당첨자 발표는 추후 안내드리겠습니다.
        </p>

        {/* 참여자 수 표시 */}
        <div className="bg-green-50 rounded-lg p-4 mb-6">
          <p className="text-sm text-gray-500">현재까지 참여자 수</p>
          <p className="text-3xl font-bold text-green-600">{participantCount}명</p>
        </div>

        {/* 버튼들 */}
        <div className="space-y-3">
          <Button onClick={onPlayAgain} size="lg" fullWidth>
            다시 플레이하기
          </Button>

          {/* 관리자용 CSV 내보내기 버튼 */}
          <Button
            onClick={handleExportCSV}
            variant="outline"
            size="md"
            fullWidth
          >
            📥 참여자 목록 CSV 내보내기
          </Button>
        </div>

        {/* 안내 문구 */}
        <p className="text-xs text-gray-400 mt-6">
          * CSV 내보내기는 관리자용 기능입니다
        </p>
      </div>
    </div>
  );
}
