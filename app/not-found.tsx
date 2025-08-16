import Link from "next/link";

export default function NotFoundPage() {
  return (
    <div className=" mx-auto bg-background w-full dark:text-white p-10 flex flex-col text-3xl space-y-4  items-center ">
      <div className="text-center ">
        <h1 className=" font-bold text-[var(--custom-primary)]">
          404  NotFound
        </h1>
        <p>Whoops! That page does not exist</p>
      </div>
      <Link
        href="/"
        className="bg-[var(--custom-primary)] text-white rounded-xl p-2"
      >
        back to home
      </Link>
    </div>
  );
}
