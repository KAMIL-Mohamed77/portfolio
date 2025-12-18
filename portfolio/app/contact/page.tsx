export default function ContactPage() {
  return (
    <section className="py-10">
      <h1 className="text-3xl font-bold">Contact</h1>
      <p className="mt-2 text-gray-600">Tu peux me contacter via ces liens :</p>

      <div className="mt-6 space-y-3">
        <a className="block underline" href="mailto:tonmail@email.com">
          📩 Email : kkamilmohamed00@gmail.com
        </a>
        <a
          className="block underline"
          href="linkedin.com/in/kamil-mohamed"
          target="_blank"
        >
          💼 LinkedIn
        </a>
        {/* <a
          className="block underline"
          href="https://github.com"
          target="_blank"
        >
          💻 GitHub
        </a> */}
      </div>
    </section>
  );
}
