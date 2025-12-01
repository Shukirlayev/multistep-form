const StepPersonal = ({ data, onChange, errors }) => {
  return (
    <div className="space-y-4">
      <div>
        <label className="label mb-2">To‘liq ism</label>
        <input
          type="text"
          className={`input w-full ${errors.fullName ? 'input-error' : ''}`}
          value={data.fullName || ''}
          onChange={(e) => onChange('fullName', e.target.value)}
          placeholder="Jane Doe"
        />
        {errors.fullName && (
          <p className="text-sm text-red-500 mt-1">{errors.fullName}</p>
        )}
      </div>
      <div>
        <label className="label mb-2">Email</label>
        <input
          type="email"
          className={`input w-full ${errors.email ? 'input-error' : ''}`}
          value={data.email || ''}
          onChange={(e) => onChange('email', e.target.value)}
          placeholder="jane@example.com"
        />
        {errors.email && (
          <p className="text-sm text-red-500 mt-1">{errors.email}</p>
        )}
      </div>
      <div>
        <label className="label mb-2">About (ixtiyoriy)</label>
        <textarea
          className="textarea w-full resize-none"
          value={data.about || ''}
          onChange={(e) => onChange('about', e.target.value)}
          placeholder="Qisqa bio..."
          rows={4}
          maxLength={150}
        ></textarea>
      </div>
    </div>
  );
};

export default StepPersonal;
