import kundali from "../../assets/kundali.png";
import ServiceCard from "./serviceCard";

function ServiceData() {
  const Data = [
    {
      id: 1,
      image: kundali,
      title: "kundali milan",
      subtitle: "jane apne jivan sathi ke sath apna future",
    },

    {
      id: 2,
      image: kundali,
      title: "varshfal",
      subtitle: "jane apne aane wale sal ke bare me",
    },

    {
      id: 3,
      image: kundali,
      title: "navgreh puja",
      subtitle: "jivn ki aisthirta ko kre sant",
    },
    {
      id: 3,
      image: kundali,
      title: "navgreh puja",
      subtitle: "jivn ki aisthirta ko kre sant",
    },
    {
      id: 3,
      image: kundali,
      title: "navgreh puja",
      subtitle: "jivn ki aisthirta ko kre sant",
    },
    {
      id: 3,
      image: kundali,
      title: "navgreh puja",
      subtitle: "jivn ki aisthirta ko kre sant",
    },
    {
      id: 3,
      image: kundali,
      title: "navgreh puja",
      subtitle: "jivn ki aisthirta ko kre sant",
    },
    {
      id: 3,
      image: kundali,
      title: "navgreh puja",
      subtitle: "jivn ki aisthirta ko kre sant",
    },
  ];
  return (
    <section>
      <div className="relative w-full h-[55vh] bg-[#6b1e2b] scrollbar-hide   overflow-hidden">
        {/* Scroll Container */}
        <div className="flex gap-5 w-full h-full overflow-x-auto scroll-smooth scrollbar-hide pt-2">
          {Data.map((item) => (
            <ServiceCard key={item.id} data={item} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default ServiceData;
