import { useParams, Link } from "react-router-dom";
import lawyers from "../data/lawyers";

function LawyerProfile() {
  const { id } = useParams();
  const lawyer = lawyers.find((l) => l.id === id);

  if (!lawyer) return <div className="p-4">Lawyer not found</div>;

  return (
    <div className="min-h-screen p-6 font-sans bg-white text-neutral-800">
      <Link
        to="/lawyers"
        className="text-sm text-blue-600 underline mb-4 block"
      >
        ← Back
      </Link>
      <div className="max-w-xl mx-auto">
        <img
          src={lawyer.photo}
          alt={lawyer.name}
          className="w-20 h-20 rounded-full object-cover mb-4"
        />
        <h1 className="text-2xl font-bold">{lawyer.name}</h1>
        <p className="text-sm text-neutral-600">
          {lawyer.city} · {lawyer.category}
        </p>
        <p className="text-sm mt-2">Languages: {lawyer.languages.join(", ")}</p>
        <p className="text-sm">Experience: {lawyer.experience} years</p>
        <p className="text-sm font-semibold mt-2">Fees: ₹{lawyer.fees}</p>

        <div className="mt-4 p-4 bg-neutral-100 rounded">
          <p className="text-sm font-medium">Contact Info:</p>
          <p className="text-sm text-neutral-500">Email: ***********</p>
          <p className="text-sm text-neutral-500">Phone: **********</p>
          <p className="text-sm text-neutral-500">WhatsApp: ********</p>

          <Link
            to={`/pay?lawyerId=${lawyer.id}`}
            className="mt-4 inline-block bg-black text-white px-5 py-2 text-sm rounded hover:bg-neutral-800"
          >
            Unlock Contact (₹{lawyer.fees})
          </Link>
        </div>
      </div>
    </div>
  );
}

export default LawyerProfile;
