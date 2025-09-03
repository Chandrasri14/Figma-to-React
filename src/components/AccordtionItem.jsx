export default function Accordion() {
  return (
    <div className="max-w-xl mx-auto bg-[#fff7f3] p-6 rounded-lg shadow-sm">
      <AccordionItem
        title="Luxury Architecture and Technology"
        description="High-end design and innovation seamlessly integrate to deliver sophisticated, high-tech living environments that epitomize modern elegance"
      />
      <AccordionItem
        title="Efficient layout design"
        description="Our layout strategies maximize efficiency, ensuring seamless integration of design and utility."
      />
      <AccordionItem
        title="Years of Guarantee"
        description="We provide a solid guarantee, ensuring durability and trust for years to come."
      />
      <AccordionItem
        title="Short Implementation time"
        description="Streamlined processes mean faster delivery without compromising quality."
      />

      <button className="mt-6 px-6 py-3 border border-[#e3572b] text-[#e3572b] rounded-full font-semibold hover:bg-[#e3572b] hover:text-white transition">
        Get started
      </button>
    </div>
  );
}
