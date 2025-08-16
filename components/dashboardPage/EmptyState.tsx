
import Image from "next/image";

const EmptyState = () => {
  return (
    <div className="flex flex-col items-center justify-center p-8 text-center max-w-md mx-auto">
      <Image
        src="/assets/emptyimg-removebg-preview (2).webp"
        alt="Empty State Illustration"
        width={250}
        height={200}
        className="mb-6"
      />
      <h1 className="text-lg font-bold mb-4">Welcome to Journal</h1>

      <p className="text-[var(--custom-gray-text)] text-sm font-serif mb-3">
        Journal makes your habit progress visible day by day. It is empty now,
        but your journey can start with a single habit.
      </p>
    </div>
  );
};

export default EmptyState;
