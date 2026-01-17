import Layout from "@/components/Layout";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Link } from "wouter";

export default function FAQ() {
  const faqs = [
    {
      question: "这个服务合法吗？会不会被封号？",
      answer: "我们的服务基于麦当劳官方公开的MCP协议接口，属于技术代操作服务。您的优惠券直接领取到您自己的账号中，不涉及任何账号交易或优惠券转让。我们严格遵守平台规则，仅提供技术便利服务。请注意，过于频繁的操作可能触飞官方风控，建议合理使用。"
    },
    {
      question: "需要提供账号密码吗？",
      answer: "完全不需要！我们采用Token授权方式，您只需在麦当劳官方MCP控制台获取授权Token即可。整个过程不涉及账号密码，Token仅用于本次领取操作，操作完成后立即销毁，确保您的账号安全。"
    },
    {
      question: "领取需要多长时间？",
      answer: "通常在2-5秒内即可完成所有可用优惠券的领取。我们的系统采用高效的并发处理技术，确保快速响应。领取完成后，您将立即收到详细的领取报告，包含每张券的状态信息。"
    },
    {
      question: "如果领取失败怎么办？",
      answer: "如果因官方活动结束、接口变动或其他原因导致无法领取，我们承诺无条件全额退款。同时，我们的客服团队会协助您排查问题。常见失败原因包括：Token已过期、当前无可领取的券、账号被风控等。"
    },
    {
      question: "支持哪些支付方式？",
      answer: "目前我们在闲鱼和拼多多平台提供服务，支持这两个平台的所有支付方式，包括支付宝、微信支付、银行卡等。购买后会自动发货，您将收到操作链接和详细教程。"
    },
    {
      question: "Token会过期吗？",
      answer: "是的，MCP Token 通常有有效期（约30天）。过期后自动化任务会停止，您需要重新登录官方控制台获取新 Token 并更新授权。我们会通过邮件或短信提醒您更新。"
    }
  ];

  return (
    <Layout>
      <div className="container px-4 md:px-6 py-12 max-w-3xl mx-auto">
        <div className="text-center mb-12 space-y-4">
          <div className="inline-block px-3 py-1 bg-muted rounded-full text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2">Help Center</div>
          <h1 className="text-4xl font-bold text-foreground">常见问题</h1>
          <p className="text-muted-foreground text-lg">关于服务的任何疑问，这里都有解答</p>
        </div>

        <Accordion type="single" collapsible className="w-full space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`} className="border border-border rounded-xl px-6 bg-white shadow-sm hover:shadow-md transition-all">
              <AccordionTrigger className="text-left text-lg font-bold text-foreground py-6 hover:no-underline">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed text-base pb-6">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <div className="mt-16 text-center">
          <p className="text-muted-foreground mb-4">没找到您想要的答案？</p>
          <a href="#" className="inline-flex items-center justify-center h-10 px-8 rounded-full bg-foreground text-background font-bold text-sm hover:bg-foreground/80 transition-colors">
            联系人工客服
          </a>
        </div>
      </div>
    </Layout>
  );
}
