const StepSummary = ({ data }) => {
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">Ko‘rib chiqish</h3>
      <div className="grid gap-2">
        <div className="flex justify-between">
          <span className="font-medium">To‘liq ism</span>
          <strong>{data.fullName}</strong>
        </div>
        <div className="flex justify-between">
          <span className="font-medium">Email</span>
          <strong>{data.email}</strong>
        </div>
      </div>
      <div className="flex justify-between">
        <span className="font-medium">Foydalanuvchi nomi</span>
        <strong>{data.username}</strong>
      </div>
      <div className="flex justify-between">
        <span className="font-medium">Tanlangan reja</span>
        <strong>{data.plan}</strong>
      </div>
      <div className="flex justify-between">
        <span className="font-medium">Email bildirishnomalari</span>
        <strong>{data.notifications ? 'Yoqilgan' : 'O‘chirilgan'}</strong>
      </div>
    </div>
  );
};

export default StepSummary;
