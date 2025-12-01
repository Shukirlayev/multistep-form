const StepPreferences = ({ data, onChange, errors }) => {
  const plans = [
    {
      id: 'Free',
      name: 'Bepul',
      price: '$0/oy',
      description: 'Boshlash uchun asosiy funksiyalar',
      features: ['5 tagacha loyiha', '1GB xotira', 'Asosiy yordam'],
    },
    {
      id: 'Pro',
      name: 'Pro',
      price: '$29/oy',
      description: 'O‘sib borayotgan jamoalar uchun ideal',
      features: [
        'Cheksiz loyiha',
        '50GB xotira',
        'Ustuvor yordam',
        'Rivojlangan tahlillar',
      ],
    },
    {
      id: 'Enterprise',
      name: 'Korporativ',
      price: 'Moslashtirilgan',
      description: 'Katta tashkilotlar uchun',
      features: [
        'Hammasi cheksiz',
        'Maxsus menejer',
        'Moslashtirilgan integratsiyalar',
        'SLA kafolati',
      ],
    },
  ];

  return (
    <div className="space-y-4">
      <div>
        <div className="flex justify-between items-center mb-3">
          <label className="label mb-1">Rejangizni tanlang</label>
          {errors.plan && (
            <span className="text-sm text-red-500">{errors.plan}</span>
          )}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {plans.map((plan) => (
            <div
              key={plan.id}
              onClick={() => onChange('plan', plan.id)}
              className={`border-2 rounded-lg p-4 cursor-pointer transition-all ${
                data.plan === plan.id
                  ? 'border-primary bg-primary/10'
                  : 'border-gray-300 hover:border-gray-400'
              }`}
            >
              <div className="flex justify-between items-center mb-2">
                <h3 className="font-bold text-lg">{plan.name}</h3>
                <span className="text-sm font-semibold">{plan.price}</span>
              </div>
              <p className="text-sm mb-3">{plan.description}</p>
              <ul className="text-xs space-y-1">
                {plan.features.map((feature, index) => (
                  <li key={index}>- {feature}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t pt-4">
        <p className="mb-3 font-medium">Bildirishnomalar sozlamalari</p>
        <label className="flex items-center cursor-pointer">
          <input
            type="checkbox"
            className="toggle toggle-sm"
            checked={!!data.notifications}
            onChange={(e) => onChange('notifications', e.target.checked)}
          />
          <span className="ml-3">
            Mahsulot yangiliklari haqida email bildirishnomalarni qabul qilish
          </span>
        </label>
      </div>
    </div>
  );
};

export default StepPreferences;
