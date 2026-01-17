import Layout from "@/components/Layout";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <Layout>
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
        <h1 className="text-9xl font-black text-primary/20">404</h1>
        <h2 className="text-3xl font-bold mt-4 mb-2">页面迷失在数字空间</h2>
        <p className="text-muted-foreground max-w-md mb-8">
          您访问的页面似乎已被黑洞吞噬，或者从未存在过。
        </p>
        <Link href="/">
          <Button size="lg" className="font-bold">
            返回安全地带
          </Button>
        </Link>
      </div>
    </Layout>
  );
}
