import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Check, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import iphoneMockup from "@/assets/image_w1376_h768_iphone-app-mockup.jpeg";
import autoIcon from "@/assets/image_w1024_h1024_icon-auto-clean.jpeg";
import securityIcon from "@/assets/image_w1024_h1024_icon-security-clean.jpeg";
import speedIcon from "@/assets/image_w1024_h1024_icon-speed-clean.jpeg";
import reportIcon from "@/assets/image_w1024_h1024_icon-report-clean.jpeg";
import userIcon from "@/assets/image_w1024_h1024_step-1-user.jpeg";
import keyIcon from "@/assets/image_w1024_h1024_step-2-key.jpeg";
import rocketIcon from "@/assets/image_w1024_h1024_step-3-rocket.jpeg";
import giftIcon from "@/assets/image_w1024_h1024_step-4-gift.jpeg";

export default function Home() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-10 pb-20 md:pt-20 md:pb-32">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col md:flex-row items-center gap-12 md:gap-20">
            {/* Text Content */}
            <div className="flex-1 space-y-8 animate-in fade-in slide-in-from-bottom-10 duration-700">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-red-50 text-primary text-xs font-bold tracking-wide uppercase">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                官方MCP协议 · 安全可靠
              </div>
              
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground leading-[1.1]">
                麦当劳优惠券<br />
                <span className="text-primary">自动代领服务</span>
              </h1>
              
              <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">
                告别手动领券的繁琐，我们为您提供专业的自动化代领服务。
                <br />
                基于官方MCP协议，安全、快速、便捷地领取所有可用优惠券。
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/get-started">
                  <Button size="lg" className="h-14 px-8 text-lg font-bold bg-primary text-white hover:bg-primary/90 shadow-lg shadow-primary/20 rounded-full transition-all hover:-translate-y-1">
                    立即开始使用 <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link href="/guide">
                  <Button size="lg" variant="outline" className="h-14 px-8 text-lg font-bold border-border bg-transparent hover:bg-muted text-foreground rounded-full">
                    了解工作原理
                  </Button>
                </Link>
              </div>

              <div className="flex items-center gap-8 pt-4">
                <div>
                  <p className="text-3xl font-bold text-foreground">2.99元</p>
                  <p className="text-sm text-muted-foreground">起步价格</p>
                </div>
                <div className="w-px h-10 bg-border"></div>
                <div>
                  <p className="text-3xl font-bold text-foreground">24/7</p>
                  <p className="text-sm text-muted-foreground">全天候服务</p>
                </div>
                <div className="w-px h-10 bg-border"></div>
                <div>
                  <p className="text-3xl font-bold text-foreground">1000+</p>
                  <p className="text-sm text-muted-foreground">满意用户</p>
                </div>
              </div>
            </div>

            {/* Hero Image */}
            <div className="flex-1 relative animate-in fade-in slide-in-from-right-10 duration-1000 delay-200">
              <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-8 border-white bg-white rotate-[-2deg] hover:rotate-0 transition-transform duration-500">
                <img 
                  src={iphoneMockup} 
                  alt="App Interface" 
                  className="w-full h-auto object-cover"
                />
                <div className="absolute top-8 right-8 bg-white/90 backdrop-blur-md px-4 py-3 rounded-xl shadow-lg animate-bounce">
                  <p className="text-xs text-muted-foreground font-bold uppercase">已为您节省</p>
                  <p className="text-2xl font-black text-primary">¥128</p>
                </div>
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-10 -right-10 w-64 h-64 bg-yellow-400/20 rounded-full blur-3xl -z-10"></div>
              <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-primary/20 rounded-full blur-3xl -z-10"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-muted/30" id="features">
        <div className="container px-4 md:px-6">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">为什么选择我们？</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              专业的技术团队，为您提供最优质的自动化服务体验
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <FeatureCard 
              icon={autoIcon}
              title="全自动领取"
              desc="一键启动，自动扫描并领取所有可用优惠券，无需手动操作"
            />
            <FeatureCard 
              icon={securityIcon}
              title="安全可靠"
              desc="基于官方MCP协议，仅需Token授权，不触碰账号密码"
            />
            <FeatureCard 
              icon={speedIcon}
              title="极速响应"
              desc="平均2秒完成领取，支持批量处理，高效省时"
            />
            <FeatureCard 
              icon={reportIcon}
              title="实时反馈"
              desc="领取完成后即时生成详细报告，清晰了解每张券的状态"
            />
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section className="py-24 bg-white relative">
        <div className="container px-4 md:px-6">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">如何使用？</h2>
            <p className="text-muted-foreground text-lg">简单四步，轻松完成优惠券领取</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            {/* Connector Line (Desktop) */}
            <div className="hidden md:block absolute top-12 left-[12%] right-[12%] h-0.5 bg-gradient-to-r from-primary/20 via-primary/50 to-primary/20 border-t-2 border-dashed border-primary/30 z-0"></div>

            <StepCard 
              number="1" 
              icon={userIcon}
              title="下单购买" 
              desc="在闲鱼或拼多多选择服务套餐，完成支付" 
            />
            <StepCard 
              number="2" 
              icon={keyIcon}
              title="获取授权" 
              desc="访问麦当劳官方MCP控制台，获取您的Token授权码" 
            />
            <StepCard 
              number="3" 
              icon={rocketIcon}
              title="提交Token" 
              desc="通过自动发货链接提交Token，系统立即开始处理" 
            />
            <StepCard 
              number="4" 
              icon={giftIcon}
              title="领取完成" 
              desc="2-5秒内完成所有券的领取，查看详细报告" 
            />
          </div>
          
          <div className="mt-16 bg-red-50 border border-red-100 rounded-2xl p-6 md:p-8 flex items-start gap-4 max-w-4xl mx-auto">
            <div className="shrink-0 w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center font-bold text-sm mt-1">!</div>
            <div>
              <h4 className="font-bold text-foreground mb-2">重要提示</h4>
              <p className="text-muted-foreground text-sm leading-relaxed">
                本服务为 <span className="font-bold text-primary">技术代操作服务</span>，您的优惠券将直接领取到您自己的麦当劳账号中。
                我们不涉及任何账号交易或优惠券转让行为。Token授权仅用于本次领取操作，操作完成后立即销毁，确保您的账号安全。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-24 bg-muted/30" id="pricing">
        <div className="container px-4 md:px-6">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">选择适合您的套餐</h2>
            <p className="text-muted-foreground text-lg">灵活的定价方案，满足不同用户的需求</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto items-end">
            {/* Plan 1 */}
            <PricingCard 
              title="单次代领"
              subtitle="适合偶尔使用的用户"
              price="2.99"
              period="每次"
              features={[
                "一次性领取所有可用券",
                "2-5秒极速完成",
                "详细领取报告",
                "24小时客服支持"
              ]}
              buttonText="立即购买"
            />
            
            {/* Plan 2 (Featured) */}
            <PricingCard 
              title="月度套餐"
              subtitle="最受欢迎的选择"
              price="19.9"
              period="每月"
              features={[
                "每月10次代领服务",
                "优先处理通道",
                "详细领取报告",
                "7x24小时客服支持",
                "活动日历提醒",
                "专属优惠通知"
              ]}
              buttonText="立即购买"
              featured={true}
              badge="最受欢迎"
              save="省33%"
            />

            {/* Plan 3 */}
            <PricingCard 
              title="季度套餐"
              subtitle="长期用户的最佳选择"
              price="49.9"
              period="每季度"
              features={[
                "每月15次代领服务",
                "最高优先级处理",
                "详细领取报告",
                "7x24小时专属客服",
                "活动日历提醒",
                "专属优惠通知",
                "定制化服务",
                "赠送3次额外代领"
              ]}
              buttonText="立即购买"
              save="省44%"
            />
          </div>
        </div>
      </section>
    </Layout>
  );
}

function FeatureCard({ icon, title, desc }: { icon: string, title: string, desc: string }) {
  return (
    <Card className="border-none shadow-sm hover:shadow-md transition-shadow bg-white">
      <div className="p-8 space-y-4">
        <div className="w-14 h-14 rounded-2xl bg-muted flex items-center justify-center">
          <img src={icon} alt={title} className="w-8 h-8 object-contain" />
        </div>
        <h3 className="text-xl font-bold text-foreground">{title}</h3>
        <p className="text-muted-foreground leading-relaxed text-sm">
          {desc}
        </p>
      </div>
    </Card>
  );
}

function StepCard({ number, icon, title, desc }: { number: string, icon: string, title: string, desc: string }) {
  return (
    <div className="relative flex flex-col items-center text-center space-y-4 bg-white p-6 rounded-2xl z-10 group hover:-translate-y-1 transition-transform">
      <div className="w-20 h-20 rounded-2xl bg-muted/50 flex items-center justify-center relative mb-2 group-hover:bg-primary/5 transition-colors">
        <span className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold text-sm shadow-md border-2 border-white">{number}</span>
        <img src={icon} alt={title} className="w-10 h-10 object-contain" />
      </div>
      <h3 className="text-lg font-bold text-foreground">{title}</h3>
      <p className="text-muted-foreground text-sm leading-relaxed px-2">{desc}</p>
    </div>
  );
}

function PricingCard({ title, subtitle, price, period, features, buttonText, featured = false, badge, save }: any) {
  return (
    <Card className={`relative overflow-hidden transition-all duration-300 ${featured ? 'border-primary shadow-xl scale-105 z-10' : 'border-border shadow-sm hover:shadow-lg'}`}>
      {featured && (
        <div className="absolute top-0 inset-x-0 h-1.5 bg-primary"></div>
      )}
      {badge && (
        <div className="absolute top-4 right-4 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
          {badge}
        </div>
      )}
      {save && (
        <div className="absolute top-4 right-4 bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
          {save}
        </div>
      )}
      
      <div className="p-8 space-y-6 bg-white">
        <div className="space-y-2">
          <h3 className="text-xl font-bold text-foreground">{title}</h3>
          <p className="text-sm text-muted-foreground">{subtitle}</p>
        </div>
        
        <div className="flex items-baseline gap-1">
          <span className="text-4xl font-black text-foreground">{price}</span>
          <span className="text-muted-foreground">/{period}</span>
        </div>
        
        <ul className="space-y-3">
          {features.map((feature: string, i: number) => (
            <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground">
              <Check className={`w-5 h-5 shrink-0 ${featured ? 'text-primary' : 'text-green-500'}`} />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
        
        <Button className={`w-full h-12 font-bold rounded-xl ${featured ? 'bg-primary hover:bg-primary/90 text-white' : 'bg-foreground hover:bg-foreground/90 text-background'}`}>
          {buttonText}
        </Button>
      </div>
    </Card>
  );
}
