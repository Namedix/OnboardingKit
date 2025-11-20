export default function ConversionProof() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-purple-50 via-white to-blue-50 relative overflow-hidden">
      <div className="absolute inset-0 bg-dot-pattern opacity-30" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Main stat */}
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-1 mb-6 bg-green-100 text-green-700 rounded-full text-sm font-medium">
            Proven Results
          </div>
          <h2 className="text-5xl sm:text-6xl font-bold mb-6">
            <span className="text-gradient">37% improvement</span>
            <br />
            in onboarding completion
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Apps improved onboarding completion by up to 37% after switching to OnboardingKit.
          </p>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <StatCard
            value="37%"
            label="Higher completion rate"
            description="Users finish onboarding flows"
          />
          <StatCard
            value="2.4x"
            label="Faster iteration"
            description="Ship new flows without app updates"
          />
          <StatCard
            value="89%"
            label="Developer satisfaction"
            description="Would recommend to peers"
          />
        </div>

        {/* Success stories */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <SuccessCard
            company="FinanceApp"
            logo="💳"
            quote="We reduced our onboarding drop-off rate from 45% to 18% in just two weeks. OnboardingKit's A/B testing helped us identify exactly what users needed."
            author="Sarah Chen"
            role="Head of Product"
            metric="+27%"
            metricLabel="completion rate"
          />
          <SuccessCard
            company="HealthTracker"
            logo="🏃"
            quote="The AI onboarding generator saved us weeks of design time. We went from idea to production in 3 days instead of 3 weeks."
            author="Mike Rodriguez"
            role="Engineering Lead"
            metric="10x"
            metricLabel="faster shipping"
          />
        </div>
      </div>
    </section>
  )
}

function StatCard({ value, label, description }: {
  value: string
  label: string
  description: string
}) {
  return (
    <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 text-center hover:border-purple-300 hover:shadow-lg transition-all">
      <div className="text-5xl font-bold text-gradient mb-3">
        {value}
      </div>
      <div className="text-lg font-semibold text-gray-900 mb-2">
        {label}
      </div>
      <div className="text-sm text-gray-600">
        {description}
      </div>
    </div>
  )
}

function SuccessCard({ 
  company, 
  logo, 
  quote, 
  author, 
  role, 
  metric, 
  metricLabel 
}: {
  company: string
  logo: string
  quote: string
  author: string
  role: string
  metric: string
  metricLabel: string
}) {
  return (
    <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 hover:border-purple-300 hover:shadow-xl transition-all">
      <div className="flex items-center gap-4 mb-6">
        <div className="text-4xl">{logo}</div>
        <div>
          <div className="font-bold text-lg text-gray-900">{company}</div>
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
            <span className="text-xl font-bold">{metric}</span>
            <span>{metricLabel}</span>
          </div>
        </div>
      </div>
      
      <blockquote className="text-gray-700 mb-6 leading-relaxed italic">
        "{quote}"
      </blockquote>
      
      <div className="flex items-center gap-3 border-t pt-4">
        <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-blue-400 rounded-full flex items-center justify-center text-white font-bold">
          {author.split(' ').map(n => n[0]).join('')}
        </div>
        <div>
          <div className="font-semibold text-gray-900">{author}</div>
          <div className="text-sm text-gray-600">{role}</div>
        </div>
      </div>
    </div>
  )
}

