import TopBar from "./TopBar";

export default function PageContainer({
  children,
  pageTitle,
}: {
  children: React.ReactNode;
  pageTitle?: string;
}) {
  return (
    <div className="flex flex-1 flex-col overflow-hidden">
      <TopBar />
      <main className="flex-1 overflow-auto px-6 py-6">
        {pageTitle && (
          <h1 className="mb-6 font-inter text-xl font-semibold tracking-tight text-primary">
            {pageTitle}
          </h1>
        )}
        {children}
      </main>
    </div>
  );
}
