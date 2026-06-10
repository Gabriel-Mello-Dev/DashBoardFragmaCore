import Image from "next/image";

export default function Header() {
  return (
   <header className="border-b border-gray-200 bg-white">
  <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-6">
    <Image
      src="/logo.jpeg"
      alt="FragmaCore"
      width={38}
      height={38}
      className="rounded-4xl"
    />

    <div>
      <h1 className="font-semibold text-gray-900">
        Dashboard FragmaCore
      </h1>

      <p className="text-sm text-gray-500">
        Monitoramento Logístico
      </p>
    </div>
  </div>
</header>
  );
}