import { profile } from "../data/profile";

function Experience() {
  const { education } = profile;

  return (
    <div className="space-y-14">
      <section>
        <h1 className="text-3xl font-semibold tracking-tight text-gray-900">
          Experience
        </h1>
        <p className="mt-3 max-w-prose text-gray-600">
          Front-end work since 2022, and earlier research in embedded systems
          and healthcare monitoring.
        </p>

        <ol className="mt-8 space-y-4">
          {profile.experience.map((job) => (
            <li
              key={`${job.organization}-${job.dates}`}
              className="rounded-2xl border border-gray-200 bg-white p-5"
            >
              <p className="text-sm text-gray-500">{job.dates}</p>
              <h2 className="mt-1 text-lg font-medium text-gray-900">
                {job.role}
              </h2>
              <p className="mt-1 text-sm text-gray-600">{job.organization}</p>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-gray-700">
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              {"products" in job &&
                job.products &&
                job.products.length > 0 && (
                <div className="mt-5">
                  <h3 className="text-sm font-medium text-gray-900">
                    Selected products
                  </h3>
                  <ul className="mt-3 grid gap-3 sm:grid-cols-2">
                    {job.products.map((product) => (
                      <li
                        key={product.name}
                        className="rounded-xl bg-gray-50 px-3 py-3"
                      >
                        <p className="font-medium text-gray-900">
                          {product.name}
                        </p>
                        <p className="text-sm text-gray-500">{product.domain}</p>
                        <p className="mt-1 text-sm leading-relaxed text-gray-700">
                          {product.summary}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </li>
          ))}
        </ol>
      </section>

      <section>
        <h2 className="text-sm font-medium tracking-wide text-gray-500 uppercase">
          Education
        </h2>
        <article className="mt-3 rounded-2xl border border-gray-200 bg-white p-5">
          <p className="text-sm text-gray-500">{education.dates}</p>
          <h3 className="mt-1 text-lg font-medium text-gray-900">
            {education.degree}
          </h3>
          <p className="mt-1 text-sm text-gray-600">{education.school}</p>
          <p className="mt-3 text-sm text-gray-700">Grade: {education.grade}</p>
          <p className="mt-3 text-sm leading-relaxed text-gray-700">
            Thesis: {education.thesis}
          </p>
          <p className="mt-2 text-sm text-gray-700">
            Thesis grade: {education.thesisGrade}
          </p>
        </article>
      </section>
    </div>
  );
}

export default Experience;
