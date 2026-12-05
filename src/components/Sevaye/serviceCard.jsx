function ServiceCard({ data }) {
  return (
    <div className="flex-shrink-0 w-[280px] h-[90%] bg-[#171717] rounded-2xl border border-[#d4af37] p-1 mt-3">
     <div className="w-full h-[80%]">
      <img src={data.image} alt={data.title} className="w-full h-full" />
     </div>

      <div className="text-[#d4af37] w-full ">
      <h3 className="!ml-5 !text-2xl">{data.title}</h3>
      <p className="!ml-5 text-[10px]">{data.subtitle}</p>
      </div>
    </div>
  );
}

export default ServiceCard;