export default function Finance() {
  const financePlans = [
    {
      name: 'Basic Plan',
      icon: '🥉',
      downPayment: '20-30%',
      tenure: '12-24 months',
      interestRate: '10-12%',
      features: [
        'Low processing fee',
        'Quick approval',
        'Minimal documentation',
        'Flexible repayment',
      ],
    },
    {
      name: 'Premium Plan',
      icon: '🥈',
      downPayment: '15-20%',
      tenure: '24-36 months',
      interestRate: '9-11%',
      features: [
        'Lower interest rates',
        'Extended tenure',
        'Fast processing',
        'Insurance included',
      ],
      popular: true,
    },
    {
      name: 'Gold Plan',
      icon: '🥇',
      downPayment: '10-15%',
      tenure: '36-48 months',
      interestRate: '8-10%',
      features: [
        'Lowest interest rates',
        'Maximum tenure',
        'Priority processing',
        'Free accessories',
      ],
    },
  ];

  return (
    <div className="bg-dark min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Easy <span className="text-primary">Finance</span> Options
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Flexible EMI plans to make your dream bike affordable. Choose the plan that suits you best.
          </p>
        </div>

        {/* Finance Plans */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {financePlans.map((plan, idx) => (
            <div
              key={idx}
              className={`bg-dark-card rounded-xl border-2 ${
                plan.popular ? 'border-primary' : 'border-gray-800'
              } p-8 hover:transform hover:scale-105 transition-all duration-300 relative`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-primary text-white px-4 py-1 rounded-full text-sm font-semibold">
                    Most Popular
                  </span>
                </div>
              )}
              
              <div className="text-center mb-6">
                <div className="text-6xl mb-4">{plan.icon}</div>
                <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex justify-between items-center pb-4 border-b border-gray-700">
                  <span className="text-gray-400">Down Payment</span>
                  <span className="text-white font-semibold">{plan.downPayment}</span>
                </div>
                <div className="flex justify-between items-center pb-4 border-b border-gray-700">
                  <span className="text-gray-400">Loan Tenure</span>
                  <span className="text-white font-semibold">{plan.tenure}</span>
                </div>
                <div className="flex justify-between items-center pb-4 border-b border-gray-700">
                  <span className="text-gray-400">Interest Rate</span>
                  <span className="text-white font-semibold">{plan.interestRate}</span>
                </div>
              </div>

              <div className="space-y-3 mb-8">
                {plan.features.map((feature, i) => (
                  <div key={i} className="flex items-center text-gray-400 text-sm">
                    <span className="text-primary mr-2">✓</span>
                    {feature}
                  </div>
                ))}
              </div>

              <button className="w-full bg-primary hover:bg-primary-dark text-white py-3 rounded-lg font-semibold transition-colors">
                Apply Now
              </button>
            </div>
          ))}
        </div>

        {/* EMI Calculator */}
        <div className="bg-dark-card p-8 rounded-xl border border-gray-800 mb-12">
          <h2 className="text-2xl font-bold text-white mb-6 text-center">EMI Calculator</h2>
          <div className="max-w-2xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div>
                <label className="block text-gray-400 mb-2 text-sm">Bike Price (₹)</label>
                <input
                  type="number"
                  placeholder="150000"
                  className="w-full bg-dark border border-gray-700 text-white px-4 py-3 rounded-lg focus:outline-none focus:border-primary"
                />
              </div>
              <div>
                <label className="block text-gray-400 mb-2 text-sm">Down Payment (₹)</label>
                <input
                  type="number"
                  placeholder="30000"
                  className="w-full bg-dark border border-gray-700 text-white px-4 py-3 rounded-lg focus:outline-none focus:border-primary"
                />
              </div>
              <div>
                <label className="block text-gray-400 mb-2 text-sm">Tenure (Months)</label>
                <select className="w-full bg-dark border border-gray-700 text-white px-4 py-3 rounded-lg focus:outline-none focus:border-primary">
                  <option value="12">12 Months</option>
                  <option value="24">24 Months</option>
                  <option value="36">36 Months</option>
                  <option value="48">48 Months</option>
                </select>
              </div>
            </div>
            <button className="w-full bg-primary hover:bg-primary-dark text-white py-4 rounded-lg font-semibold text-lg transition-colors">
              Calculate EMI
            </button>
          </div>
        </div>

        {/* Documents Required */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
          <div className="bg-dark-card p-8 rounded-xl border border-gray-800">
            <h2 className="text-2xl font-bold text-white mb-6">Documents Required</h2>
            <div className="space-y-4">
              <div className="flex items-start">
                <span className="text-primary text-xl mr-4">📄</span>
                <div>
                  <h3 className="text-white font-semibold mb-1">Identity Proof</h3>
                  <p className="text-gray-400 text-sm">Aadhaar Card / PAN Card / Driving License</p>
                </div>
              </div>
              <div className="flex items-start">
                <span className="text-primary text-xl mr-4">🏠</span>
                <div>
                  <h3 className="text-white font-semibold mb-1">Address Proof</h3>
                  <p className="text-gray-400 text-sm">Utility Bill / Rent Agreement / Passport</p>
                </div>
              </div>
              <div className="flex items-start">
                <span className="text-primary text-xl mr-4">💼</span>
                <div>
                  <h3 className="text-white font-semibold mb-1">Income Proof</h3>
                  <p className="text-gray-400 text-sm">Salary Slips / Bank Statements / ITR</p>
                </div>
              </div>
              <div className="flex items-start">
                <span className="text-primary text-xl mr-4">📸</span>
                <div>
                  <h3 className="text-white font-semibold mb-1">Photographs</h3>
                  <p className="text-gray-400 text-sm">Recent passport size photographs</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-dark-card p-8 rounded-xl border border-gray-800">
            <h2 className="text-2xl font-bold text-white mb-6">Finance Benefits</h2>
            <ul className="space-y-4">
              <li className="flex items-start">
                <span className="text-primary text-2xl mr-4">✓</span>
                <div>
                  <h3 className="text-white font-semibold mb-1">Quick Approval</h3>
                  <p className="text-gray-400 text-sm">Get loan approval within 24-48 hours</p>
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-primary text-2xl mr-4">✓</span>
                <div>
                  <h3 className="text-white font-semibold mb-1">Low Interest Rates</h3>
                  <p className="text-gray-400 text-sm">Competitive rates starting from 8%</p>
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-primary text-2xl mr-4">✓</span>
                <div>
                  <h3 className="text-white font-semibold mb-1">Flexible Tenure</h3>
                  <p className="text-gray-400 text-sm">Choose repayment period from 12-48 months</p>
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-primary text-2xl mr-4">✓</span>
                <div>
                  <h3 className="text-white font-semibold mb-1">Zero Foreclosure</h3>
                  <p className="text-gray-400 text-sm">No charges on early loan closure</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Partner Banks */}
        <div className="bg-dark-card p-8 rounded-xl border border-gray-800 mb-12">
          <h2 className="text-2xl font-bold text-white mb-6 text-center">Our Banking Partners</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {['HDFC Bank', 'ICICI Bank', 'Axis Bank', 'Kotak Mahindra'].map((bank, idx) => (
              <div key={idx} className="bg-dark p-6 rounded-lg flex items-center justify-center text-gray-400 font-semibold border border-gray-700">
                {bank}
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="bg-primary p-8 rounded-xl text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Need Finance Assistance?</h2>
          <p className="text-white opacity-90 mb-6 text-lg">
            Our finance experts are here to help you choose the best plan
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="tel:09841576000"
              className="bg-white text-primary px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors"
            >
              📞 Call: 098415 76000
            </a>
            <a
              href="https://wa.me/919841576000"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-green-700 transition-colors"
            >
              💬 WhatsApp Us
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
