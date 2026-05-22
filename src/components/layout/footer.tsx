export default function Footer() {
  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="kugua-container py-8 text-center text-sm text-muted-foreground">
        <p className="font-medium text-foreground mb-1">苦瓜</p>
        <p>清新简洁的会员专属内容平台</p>
        <p className="mt-4">&copy; {new Date().getFullYear()} 苦瓜. All rights reserved.</p>
      </div>
    </footer>
  );
}
