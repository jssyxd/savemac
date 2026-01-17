import Layout from "@/components/Layout";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useState } from "react";
import { toast } from "sonner";
import { Link } from "wouter";
import { ArrowRight, CheckCircle2, AlertCircle, Loader2, Shield } from "lucide-react";

export default function Guide() {
  const [token, setToken] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (token.length < 10) {
      toast.error("Token 格式看似不正确，请检查后重试");
      return;
    }
    
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      toast.success("验证成功！服务已启动，请检查您的麦当劳APP券包。");
      // Switch to step 3 using DOM event since Tabs component doesn't expose easy imperative control without state lift
      document.querySelector('[value="step3"]')?.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    }, 2000);
  };

  return (
    <Layout>
      <div className="container px-4 md:px-6 py-12 max-w-4xl mx-auto">
        <div className="text-center mb-12 space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold">接入指南</h1>
          <p className="text-muted-foreground text-lg">仅需三步，3分钟完成服务接入</p>
        </div>

        <Tabs defaultValue="step1" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8 h-14 bg-muted/50 p-1 rounded-xl">
            <TabsTrigger value="step1" className="text-base font-medium rounded-lg data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all">1. 获取 Token</TabsTrigger>
            <TabsTrigger value="step2" className="text-base font-medium rounded-lg data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all">2. 提交授权</TabsTrigger>
            <TabsTrigger value="step3" className="text-base font-medium rounded-lg data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all">3. 验证结果</TabsTrigger>
          </TabsList>
          
          <div className="mt-8">
            <TabsContent value="step1" className="space-y-6 animate-in fade-in slide-in-from-bottom-5">
              <Card className="border-primary/20 bg-card/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary text-sm font-bold">1</span>
                    访问官方控制台
                  </CardTitle>
                  <CardDescription>
                    我们需要从麦当劳官方开放平台获取您的身份标识 (MCP Token)
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 rounded-lg bg-muted/50 border border-border text-sm leading-relaxed space-y-2">
                    <p>1. 浏览器访问：<a href="https://open.mcd.cn/mcp/doc" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-mono">https://open.mcd.cn/mcp/doc</a></p>
                    <p>2. 点击右上角 <span className="font-bold">登录</span> 按钮，使用手机号验证码登录。</p>
                    <p>3. 登录成功后，点击页面顶部的 <span className="font-bold">控制台</span>。</p>
                    <p>4. 在控制台首页，点击 <span className="font-bold">激活</span> 按钮，同意协议。</p>
                    <p>5. 复制页面显示的 <span className="bg-muted px-2 py-0.5 rounded font-mono text-primary">Bearer eyJhb...</span> 完整 Token 字符串。</p>
                  </div>
                  <div className="flex justify-end">
                    <Button onClick={() => document.querySelector('[value="step2"]')?.dispatchEvent(new MouseEvent('click', { bubbles: true }))}>
                      我已复制 Token，下一步 <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="step2" className="space-y-6 animate-in fade-in slide-in-from-bottom-5">
              <Card className="border-primary/20 bg-card/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary text-sm font-bold">2</span>
                    提交服务授权
                  </CardTitle>
                  <CardDescription>
                    我们将验证您的 Token 有效性并初始化自动化任务
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="token">MCP Token</Label>
                      <Input 
                        id="token" 
                        placeholder="在此粘贴您的 Token (以 Bearer 开头...)" 
                        className="h-14 font-mono text-sm bg-background/50 border-primary/20 focus:border-primary"
                        value={token}
                        onChange={(e) => setToken(e.target.value)}
                      />
                      <p className="text-xs text-muted-foreground flex items-center gap-1">
                        <Shield className="w-3 h-3" /> 数据仅用于本次验证，不会明文存储
                      </p>
                    </div>
                    <Button type="submit" className="w-full h-12 font-bold text-lg" disabled={isLoading}>
                      {isLoading ? (
                        <>
                          <Loader2 className="mr-2 h-5 w-5 animate-spin" /> 正在验证连接...
                        </>
                      ) : (
                        "启动自动化服务"
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="step3" className="space-y-6 animate-in fade-in slide-in-from-bottom-5">
              <Card className="border-green-500/20 bg-green-500/5 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-green-500">
                    <CheckCircle2 className="w-6 h-6" />
                    服务运行中
                  </CardTitle>
                  <CardDescription>
                    您已成功接入！
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p>系统将在后台持续为您监控和领取优惠券。您可以随时打开麦当劳 APP 的 "券包" 查看最新领取的优惠。</p>
                  <div className="p-4 bg-background/50 rounded-lg border border-border">
                    <h4 className="font-bold mb-2 text-sm">注意事项：</h4>
                    <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                      <li>Token 有效期通常为 30 天，失效后请重新获取。</li>
                      <li>请勿在短时间内频繁手动调用接口，以免触发官方风控。</li>
                      <li>如有任何问题，请随时联系客服。</li>
                    </ul>
                  </div>
                  <div className="flex gap-4">
                    <Link href="/">
                      <Button variant="outline" className="w-full">返回首页</Button>
                    </Link>
                    <Link href="/faq">
                      <Button className="w-full">查看常见问题</Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </Layout>
  );
}
