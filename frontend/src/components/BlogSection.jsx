import React, { useState } from 'react';
import { Calendar, User, ArrowRight, Clock } from 'lucide-react';

const BlogSection = () => {
  const [selectedBlog, setSelectedBlog] = useState(null);

  const blogs = [
    {
      id: 1,
      title: "How Depending Only on AI Patent Reports Costs Business Millions",
      excerpt: "Discover the hidden financial risks of relying solely on AI-generated patent analysis and why human verification is essential for business success.",
      content: `The allure of AI-powered patent analysis is undeniable - fast, cost-effective, and seemingly comprehensive. However, businesses that rely exclusively on AI-generated patent reports are unknowingly exposing themselves to significant financial risks.

**The Hidden Costs of AI-Only Analysis:**

1. **Missed Prior Art**: AI systems often miss nuanced prior art references, especially in non-patent literature, leading to invalid patent applications that waste $50K-$200K in filing costs.

2. **False Freedom-to-Operate**: Incomplete FTO analysis can result in costly patent infringement lawsuits, with average litigation costs exceeding $3 million per case.

3. **Strategic Blind Spots**: AI lacks business context, missing strategic opportunities that could generate millions in licensing revenue or competitive advantages.

4. **Regulatory Compliance Gaps**: In regulated industries, AI-missed patent landscapes can lead to regulatory delays costing $100K+ per month.

**Real-World Impact:**
A Fortune 500 client came to us after their AI-only approach led to a $15M licensing dispute. Our expert verification revealed prior art that invalidated the problematic patent, saving them millions in settlement costs.

At Innovlytix, we bridge this gap by combining AI efficiency with human expertise, ensuring your patent decisions are both fast and financially sound.`,
      author: "Dr. Sarah Mitchell",
      date: "2024-01-15",
      readTime: "8 min read",
      category: "Business Intelligence"
    },
    {
      id: 2,
      title: "How Innovlytix Helps Clients Get Better Insights Using Human Intelligence",
      excerpt: "Learn how our expert verification process transforms AI reports into actionable business intelligence that drives strategic decisions.",
      content: `At Innovlytix, we've perfected the art of transforming raw AI-generated patent data into strategic business intelligence. Our approach combines cutting-edge AI efficiency with irreplaceable human expertise.

**Our Human Intelligence Advantage:**

1. **Domain Expertise**: Our 50+ experts across technology domains bring 10+ years of specialized knowledge that AI simply cannot replicate.

2. **Contextual Understanding**: While AI processes data, our experts understand business implications, market dynamics, and strategic positioning.

3. **Quality Assurance**: Multi-layer human verification catches AI hallucinations and ensures 98% accuracy rates.

4. **Strategic Insights**: We don't just verify - we provide actionable recommendations that drive business decisions.

**Client Success Story:**
TechCorp's AI analysis identified 200 patents as potential threats. Our expert verification revealed only 15 were actually relevant, saving them $2M in unnecessary licensing negotiations while identifying 3 key acquisition targets.

**The Innovlytix Process:**
- Expert Assignment: Each report is matched with domain specialists
- Comprehensive Review: Technical accuracy and business relevance verification
- Strategic Analysis: Market positioning and competitive intelligence
- Quality Assurance: Final verification by senior experts
- Actionable Output: Business-ready insights with confidence ratings

This human-centric approach has helped our clients make informed decisions worth over $500M in combined strategic value.`,
      author: "Michael Chen",
      date: "2024-01-22",
      readTime: "6 min read",
      category: "Expert Analysis"
    },
    {
      id: 3,
      title: "5 Critical Points to Check in Your AI-Generated Patent Reports",
      excerpt: "Essential validation checkpoints that every business should apply to AI patent analysis before making critical IP decisions.",
      content: `Before making any business decision based on AI-generated patent reports, these 5 critical validation points could save your company millions:

**1. Prior Art Completeness**
- Verify coverage across all patent databases
- Check non-patent literature inclusion
- Validate search strategy comprehensiveness
- Red Flag: Missing obscure but relevant prior art

**2. Claim Interpretation Accuracy**
- Ensure proper claim construction
- Verify scope understanding
- Check for overly broad or narrow interpretations
- Red Flag: Misunderstood claim elements or limitations

**3. Jurisdictional Coverage**
- Confirm geographic scope alignment with business needs
- Verify local patent law considerations
- Check for regional filing strategy implications
- Red Flag: Missed jurisdiction-specific nuances

**4. Commercial Context**
- Validate market relevance of identified patents
- Ensure business model alignment
- Check competitive landscape accuracy
- Red Flag: Technically relevant but commercially irrelevant results

**5. Confidence and Uncertainty Assessment**
- Review AI confidence scores critically
- Identify high-uncertainty areas
- Flag potential false positives/negatives
- Red Flag: Overconfident AI predictions without human validation

**The Innovlytix Advantage:**
Our expert verification process specifically targets these 5 critical areas, with dedicated specialists for each validation point. We've identified critical gaps in over 85% of AI reports we review.

Don't let AI blind spots become business risks - ensure your patent intelligence is expert-verified.`,
      author: "Dr. James Wilson",
      date: "2024-01-29",
      readTime: "7 min read",
      category: "Verification Guide"
    },
    {
      id: 4,
      title: "AI vs Human-Curated Patent Reports: The Complete Comparison",
      excerpt: "An in-depth analysis comparing AI-generated and human-curated patent reports across accuracy, speed, cost, and strategic value.",
      content: `The patent analysis landscape has evolved dramatically with AI, but understanding when to use AI versus human curation is crucial for optimal business outcomes.

**Speed & Efficiency:**
- **AI Reports**: Minutes to hours for initial analysis
- **Human Curated**: Days to weeks for comprehensive review
- **Innovlytix Hybrid**: 2-5 days for expert-verified results

**Accuracy Comparison:**
- **AI Only**: 70-80% accuracy in complex scenarios
- **Human Only**: 95%+ accuracy but resource-intensive  
- **Innovlytix Verified**: 98% accuracy with AI efficiency

**Cost Analysis:**
- **Pure AI**: $50-200 per report
- **Pure Human**: $2000-5000 per report
- **Innovlytix Hybrid**: $499-799 per report

**Strategic Value:**
AI excels at data processing but lacks:
- Business context understanding
- Strategic opportunity identification
- Risk assessment nuance
- Competitive intelligence synthesis

Human experts provide:
- Market-aware analysis
- Strategic recommendations
- Risk mitigation strategies
- Actionable business intelligence

**When to Choose Each Approach:**
- **AI Only**: Initial screening, high-volume processing
- **Human Curated**: Critical business decisions, complex analysis
- **Hybrid (Innovlytix)**: Best of both worlds for business-critical IP decisions

**Real ROI Impact:**
Clients using our hybrid approach report 3x better strategic outcomes compared to AI-only analysis, with decision confidence rates above 95%.`,
      author: "Emma Rodriguez",
      date: "2024-02-05",
      readTime: "9 min read",
      category: "Comparative Analysis"
    },
    {
      id: 5,
      title: "Always Take Expert Opinion: Verify Your AI Reports for Profound Business Decisions",
      excerpt: "Why expert verification is non-negotiable for high-stakes patent decisions and how it protects your business interests.",
      content: `In the high-stakes world of patent intelligence, the difference between AI-generated insights and expert-verified intelligence can determine business success or failure.

**The Stakes Are Too High for AI Alone:**

**Multi-Million Dollar Decisions**
Patent decisions often involve:
- R&D investments worth $10M+
- Market entry strategies affecting $100M+ revenues
- Licensing deals worth millions annually
- Acquisition decisions based on IP portfolios

**Critical Business Scenarios Requiring Expert Verification:**

1. **Pre-Acquisition Due Diligence**
   - IP portfolio valuation
   - Hidden liability identification
   - Strategic asset assessment

2. **Product Launch Decisions**
   - FTO analysis for market entry
   - Competitive landscape assessment
   - Risk mitigation strategies

3. **Patent Portfolio Strategy**
   - Filing strategy optimization
   - Licensing opportunity identification
   - Defensive patent positioning

4. **Litigation Support**
   - Prior art searches for invalidity
   - Infringement analysis
   - Damages assessment

**The Expert Verification Advantage:**

**Contextual Intelligence**: Experts understand not just what patents exist, but what they mean for your business strategy.

**Risk Assessment**: Human judgment identifies subtle risks that AI algorithms miss.

**Strategic Opportunities**: Experts spot licensing, acquisition, and competitive opportunities beyond AI capabilities.

**Regulatory Awareness**: Domain experts understand jurisdiction-specific nuances crucial for global businesses.

**The Innovlytix Promise:**
Every report undergoes multi-expert verification, ensuring your business decisions are based on the highest quality intelligence. Our clients report 95%+ confidence in their patent-driven business decisions.

Don't let AI limitations become business liabilities - ensure expert verification for all critical patent intelligence.`,
      author: "Dr. David Park",
      date: "2024-02-12",
      readTime: "8 min read",
      category: "Business Strategy"
    },
    {
      id: 6,
      title: "Patent Intelligence in the Age of AI: Balancing Automation and Expertise",
      excerpt: "Exploring the future of patent analysis where AI and human intelligence create unprecedented value for businesses.",
      content: `The patent intelligence landscape is undergoing a revolutionary transformation, where the convergence of AI capabilities and human expertise is creating unprecedented opportunities for businesses.

**The Evolution of Patent Intelligence:**

**First Generation**: Manual patent searches and analysis
- Time-intensive but thorough
- Expert-driven insights
- Limited scalability

**Second Generation**: AI-powered automation  
- Rapid processing capabilities
- Cost-effective scaling
- Accuracy limitations in complex scenarios

**Third Generation**: Hybrid Intelligence (The Innovlytix Model)
- AI efficiency + Human expertise
- Scalable accuracy
- Strategic business integration

**The Hybrid Advantage:**

**Enhanced Accuracy**: AI processes vast datasets while experts ensure contextual accuracy and business relevance.

**Strategic Integration**: Human intelligence translates patent data into actionable business strategy.

**Risk Mitigation**: Expert oversight prevents costly AI-driven errors in critical business decisions.

**Competitive Intelligence**: Human analysts identify strategic opportunities and competitive threats beyond AI capabilities.

**Future Implications:**

**Market Disruption**: Companies leveraging hybrid intelligence gain significant competitive advantages in IP-driven markets.

**Investment Protection**: Expert-verified patent intelligence protects multi-million dollar R&D investments.

**Strategic Agility**: Rapid, accurate patent intelligence enables faster, more confident business decisions.

**The Innovlytix Innovation:**
We've pioneered the integration of AI efficiency with human expertise, creating a new standard for patent intelligence that serves as the foundation for strategic business decisions.

Our clients are not just getting patent reports - they're gaining competitive intelligence that drives business growth and protects strategic investments.

The future belongs to businesses that can harness both AI power and human wisdom. The question isn't whether to use AI or experts - it's how to best combine them for maximum strategic advantage.`,
      author: "Lisa Thompson",
      date: "2024-02-19",
      readTime: "10 min read",
      category: "Future Insights"
    }
  ];

  const openBlog = (blog) => {
    setSelectedBlog(blog);
  };

  const closeBlog = () => {
    setSelectedBlog(null);
  };

  if (selectedBlog) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl max-w-4xl max-h-[90vh] overflow-y-auto">
          <div className="p-8">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-4">{selectedBlog.title}</h1>
                <div className="flex items-center space-x-6 text-gray-600">
                  <div className="flex items-center">
                    <User size={16} className="mr-2" />
                    {selectedBlog.author}
                  </div>
                  <div className="flex items-center">
                    <Calendar size={16} className="mr-2" />
                    {selectedBlog.date}
                  </div>
                  <div className="flex items-center">
                    <Clock size={16} className="mr-2" />
                    {selectedBlog.readTime}
                  </div>
                </div>
              </div>
              <button
                onClick={closeBlog}
                className="text-gray-500 hover:text-gray-700 text-2xl"
              >
                ×
              </button>
            </div>
            <div className="prose max-w-none text-gray-700 leading-relaxed">
              {selectedBlog.content.split('\n').map((paragraph, index) => (
                <p key={index} className="mb-4 whitespace-pre-line">{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <section id="blog" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Latest <span className="text-blue-600">Insights</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Expert insights on patent intelligence, AI limitations, and strategic IP decision-making 
            from our team of domain specialists.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.map((blog) => (
            <article
              key={blog.id}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 cursor-pointer"
              onClick={() => openBlog(blog)}
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm font-medium">
                    {blog.category}
                  </span>
                  <span className="text-gray-500 text-sm">{blog.readTime}</span>
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
                  {blog.title}
                </h3>
                
                <p className="text-gray-600 mb-4 line-clamp-3">
                  {blog.excerpt}
                </p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-gray-500">
                    <User size={14} />
                    <span className="text-sm">{blog.author}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-gray-500">
                    <Calendar size={14} />
                    <span className="text-sm">{blog.date}</span>
                  </div>
                </div>
                
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <div className="flex items-center text-blue-600 hover:text-blue-700 transition-colors duration-200">
                    <span className="font-medium">Read More</span>
                    <ArrowRight size={16} className="ml-2" />
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;