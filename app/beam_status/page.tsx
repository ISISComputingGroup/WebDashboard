import BeamStatusDisplay from "@/app/components/BeamStatusDisplay";
import ShowHideBeamInfo from "@/app/components/ShowHideBeamInfo";

export default function BeamStatus() {
  return (
    <main
      className={`flex min-h-screen bg-white dark:bg-zinc-800 flex-col items-center justify-between`}
    >
      <section className="rounded-xl w-full md:px-0 md:w-11/12 my-2">
        <div className="mx-auto">
          <h1 className="w-full text-left text-black dark:text-white font-semibold text-2xl p-2">
            ISIS Beam Status
          </h1>
          <ShowHideBeamInfo />
          <div className="w-full mx-auto text-left flex justify-center items-center pb-8 px-2">
            <BeamStatusDisplay />
          </div>
          <h1 className="w-full text-left text-black dark:text-white font-semibold text-2xl p-2">
            MCR News
          </h1>
          <iframe
            src="https://dataweb.isis.rl.ac.uk/mcr/mcrnews.txt"
            title="MCR News"
            className="w-full h-96 rounded-xl bg-white"
          />
          <a
            href="https://www.isis.stfc.ac.uk/beam-status/"
            className="block p-2 mb-8 text-black dark:text-white underline"
            target="_blank"
            rel="noopener"
          >
            View beam status on the ISIS website
          </a>
        </div>
      </section>
    </main>
  );
}
