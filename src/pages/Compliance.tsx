import Layout from "@/components/Layout";

export default function Compliance() {
  return (
    <Layout>
      <div className="container px-4 md:px-6 py-12 max-w-4xl mx-auto">
        <div className="space-y-8">
          <div>
            <h1 className="text-4xl font-bold mb-4">合规声明与隐私政策</h1>
            <p className="text-muted-foreground">最后更新：2026年1月18日</p>
          </div>

          <div className="prose prose-invert max-w-none">
            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-foreground">1. 服务性质声明</h2>
              <p className="text-muted-foreground leading-relaxed">
                本服务（McCoupon SaaS）仅提供基于麦当劳官方开放平台（Model Context Protocol）接口的技术代操作工具。
                <br/>
                <strong className="text-primary">我们郑重声明：</strong>
                <ul className="list-disc pl-5 mt-2 space-y-2">
                  <li>我们不出售任何优惠券、兑换码或相关资产。</li>
                  <li>所有优惠券均由麦当劳官方直接发放至用户本人的账户。</li>
                  <li>我们不提供任何形式的账号买卖、转让或共享服务。</li>
                  <li>本服务旨在帮助用户提升操作效率，不构成对麦当劳官方系统的入侵或破坏。</li>
                </ul>
              </p>
            </section>

            <section className="space-y-4 pt-8">
              <h2 className="text-2xl font-bold text-foreground">2. 隐私保护承诺</h2>
              <p className="text-muted-foreground leading-relaxed">
                我们深知用户隐私的重要性，并承诺采取最严格的措施保护您的数据安全：
                <ul className="list-disc pl-5 mt-2 space-y-2">
                  <li><strong className="text-foreground">数据最小化：</strong> 我们仅收集执行任务所必需的 MCP Token，不收集您的手机号、密码、支付信息或其他无关个人信息。</li>
                  <li><strong className="text-foreground">不存储敏感信息：</strong> 您的 Token 仅在内存中临时驻留用于验证和执行任务，任务完成或会话结束后立即销毁，绝不持久化存储于我们的数据库中。</li>
                  <li><strong className="text-foreground">无第三方共享：</strong> 我们绝不会将您的任何信息出售、出租或共享给任何第三方机构或个人。</li>
                </ul>
              </p>
            </section>

            <section className="space-y-4 pt-8">
              <h2 className="text-2xl font-bold text-foreground">3. 免责条款</h2>
              <p className="text-muted-foreground leading-relaxed">
                <ul className="list-disc pl-5 mt-2 space-y-2">
                  <li>用户需自行承担因违反麦当劳官方服务条款（如将个人优惠券用于商业转售）而导致的账号风险。</li>
                  <li>因官方接口维护、政策调整或不可抗力导致服务暂停，我们将尽力通知但不对因此产生的损失负责。</li>
                  <li>本工具仅供个人学习和技术研究使用，禁止用于任何非法用途。</li>
                </ul>
              </p>
            </section>
          </div>
        </div>
      </div>
    </Layout>
  );
}
