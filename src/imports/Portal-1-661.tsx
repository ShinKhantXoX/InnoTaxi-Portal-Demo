import svgPaths from "./svg-t0v4ycqzek";
import imgPrimitiveImg from "figma:asset/a428376d9c7141fcc6a50336dc3c39057a7d4ecc.png";
import imgPrimitiveImg1 from "figma:asset/026b3e78c31a76fc3722139c09208c6cc7d88bef.png";
import imgPrimitiveImg2 from "figma:asset/772d5ab73165b6c6919706089e98ec03e7c8d086.png";
import imgPrimitiveImg3 from "figma:asset/29f9ddd7342ab6a5078d7b30db447a43a44fffa6.png";
import imgPrimitiveImg4 from "figma:asset/13132fc645fe7d81eb3c8dfafabb2fd87b01e9d6.png";
import imgImageInnoTaxi from "figma:asset/8d8e8db1766303df703d501125f10b1d295cf64c.png";
import { imgGroup } from "./svg-xsfpu";

function Heading() {
  return (
    <div className="flex-[1_0_0] h-[36px] min-h-px min-w-px relative" data-name="Heading 1">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[36px] left-0 not-italic text-[#0a0a0a] text-[24px] top-0 tracking-[0.0703px] whitespace-nowrap">Overview</p>
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="h-[36px] relative shrink-0 w-[100.039px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center relative size-full">
        <Heading />
      </div>
    </div>
  );
}

function Icon() {
  return (
    <div className="h-[16px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-[12.5%_20.83%_20.83%_12.5%]" data-name="Vector">
        <div className="absolute inset-[-6.25%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
            <path d={svgPaths.p1b38bb40} id="Vector" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[69.58%_12.5%_12.5%_69.58%]" data-name="Vector">
        <div className="absolute inset-[-23.26%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.2 4.2">
            <path d={svgPaths.p3195c6c0} id="Vector" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container3() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 pl-[12px] pr-[-28px] pt-[-8px] size-0 top-[18px]" data-name="Container">
      <Icon />
    </div>
  );
}

function Icon1() {
  return (
    <div className="absolute left-[8px] size-[20px] top-[8px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.p1c3efea0} id="Vector" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p25877f40} id="Vector_2" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function Text() {
  return <div className="absolute bg-[#d4183d] left-[22px] rounded-[16777200px] size-[8px] top-[6px]" data-name="Text" />;
}

function Button() {
  return (
    <div className="absolute left-[12px] rounded-[10px] size-[36px] top-0" data-name="Button">
      <Icon1 />
      <Text />
    </div>
  );
}

function PrimitiveImg() {
  return (
    <div className="flex-[1_0_0] h-[32px] min-h-px min-w-px relative" data-name="Primitive.img">
      <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPrimitiveImg} />
    </div>
  );
}

function PrimitiveSpan() {
  return (
    <div className="absolute content-stretch flex items-start left-[60px] overflow-clip rounded-[16777200px] size-[32px] top-[2px]" data-name="Primitive.span">
      <PrimitiveImg />
    </div>
  );
}

function Container2() {
  return (
    <div className="h-[36px] relative shrink-0 w-[92px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Container3 />
        <Button />
        <PrimitiveSpan />
      </div>
    </div>
  );
}

function Header() {
  return (
    <div className="bg-white h-[64px] relative shrink-0 w-[1295px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[rgba(0,0,0,0.1)] border-b border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between pb-px px-[24px] relative size-full">
        <Container1 />
        <Container2 />
      </div>
    </div>
  );
}

function Paragraph() {
  return (
    <div className="h-[19.5px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[19.5px] left-0 not-italic text-[#717182] text-[13px] top-px tracking-[-0.0762px] whitespace-nowrap">Total Revenue</p>
    </div>
  );
}

function Paragraph1() {
  return (
    <div className="h-[42px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[42px] left-0 not-italic text-[#0a0a0a] text-[28px] top-[0.5px] tracking-[0.3828px] whitespace-nowrap">$45,231</p>
    </div>
  );
}

function Container5() {
  return (
    <div className="h-[65.5px] relative shrink-0 w-[103.758px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start relative size-full">
        <Paragraph />
        <Paragraph1 />
      </div>
    </div>
  );
}

function Icon2() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d="M10 1.66667V18.3333" id="Vector" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p3055a600} id="Vector_2" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function Container6() {
  return (
    <div className="bg-[#ececf0] relative rounded-[16777200px] shrink-0 size-[44px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon2 />
      </div>
    </div>
  );
}

function FEe1() {
  return (
    <div className="content-stretch flex h-[65.5px] items-center justify-between relative shrink-0 w-full" data-name="fEe">
      <Container5 />
      <Container6 />
    </div>
  );
}

function Icon3() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p154e6c80} id="Vector" stroke="var(--stroke-0, #009966)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p22879fc0} id="Vector_2" stroke="var(--stroke-0, #009966)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Text1() {
  return (
    <div className="h-[19.5px] relative shrink-0 w-[44.797px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[19.5px] left-0 not-italic text-[#096] text-[13px] top-px tracking-[-0.0762px] whitespace-nowrap">+20.1%</p>
      </div>
    </div>
  );
}

function Text2() {
  return (
    <div className="h-[19.5px] relative shrink-0 w-[95.508px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[19.5px] left-0 not-italic text-[#717182] text-[13px] top-px tracking-[-0.0762px] whitespace-nowrap">from last month</p>
      </div>
    </div>
  );
}

function FEe2() {
  return (
    <div className="content-stretch flex gap-[4px] h-[19.5px] items-center relative shrink-0 w-full" data-name="fEe">
      <Icon3 />
      <Text1 />
      <Text2 />
    </div>
  );
}

function Ri() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-[297.75px]" data-name="Ri">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-start pt-[24px] px-[24px] relative size-full">
        <FEe1 />
        <FEe2 />
      </div>
    </div>
  );
}

function Li() {
  return (
    <div className="bg-white col-1 content-stretch flex flex-col items-start justify-self-stretch p-px relative rounded-[14px] row-1 self-stretch shrink-0" data-name="Li">
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <Ri />
    </div>
  );
}

function Paragraph2() {
  return (
    <div className="h-[19.5px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[19.5px] left-0 not-italic text-[#717182] text-[13px] top-px tracking-[-0.0762px] whitespace-nowrap">Total Users</p>
    </div>
  );
}

function Paragraph3() {
  return (
    <div className="h-[42px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[42px] left-0 not-italic text-[#0a0a0a] text-[28px] top-[0.5px] tracking-[0.3828px] whitespace-nowrap">2,350</p>
    </div>
  );
}

function Container7() {
  return (
    <div className="h-[65.5px] relative shrink-0 w-[73.602px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start relative size-full">
        <Paragraph2 />
        <Paragraph3 />
      </div>
    </div>
  );
}

function Icon4() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.p25397b80} id="Vector" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p2c4f400} id="Vector_2" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p2241fff0} id="Vector_3" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.pae3c380} id="Vector_4" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function Container8() {
  return (
    <div className="bg-[#ececf0] relative rounded-[16777200px] shrink-0 size-[44px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon4 />
      </div>
    </div>
  );
}

function FEe3() {
  return (
    <div className="content-stretch flex h-[65.5px] items-center justify-between relative shrink-0 w-full" data-name="fEe">
      <Container7 />
      <Container8 />
    </div>
  );
}

function Icon5() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p154e6c80} id="Vector" stroke="var(--stroke-0, #009966)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p22879fc0} id="Vector_2" stroke="var(--stroke-0, #009966)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Text3() {
  return (
    <div className="h-[19.5px] relative shrink-0 w-[45.016px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[19.5px] left-0 not-italic text-[#096] text-[13px] top-px tracking-[-0.0762px] whitespace-nowrap">+15.3%</p>
      </div>
    </div>
  );
}

function Text4() {
  return (
    <div className="h-[19.5px] relative shrink-0 w-[95.508px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[19.5px] left-0 not-italic text-[#717182] text-[13px] top-px tracking-[-0.0762px] whitespace-nowrap">from last month</p>
      </div>
    </div>
  );
}

function FEe4() {
  return (
    <div className="content-stretch flex gap-[4px] h-[19.5px] items-center relative shrink-0 w-full" data-name="fEe">
      <Icon5 />
      <Text3 />
      <Text4 />
    </div>
  );
}

function Ri1() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-[297.75px]" data-name="Ri">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-start pt-[24px] px-[24px] relative size-full">
        <FEe3 />
        <FEe4 />
      </div>
    </div>
  );
}

function Li1() {
  return (
    <div className="bg-white col-2 content-stretch flex flex-col items-start justify-self-stretch p-px relative rounded-[14px] row-1 self-stretch shrink-0" data-name="Li">
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <Ri1 />
    </div>
  );
}

function Paragraph4() {
  return (
    <div className="h-[19.5px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[19.5px] left-0 not-italic text-[#717182] text-[13px] top-px tracking-[-0.0762px] whitespace-nowrap">Total Orders</p>
    </div>
  );
}

function Paragraph5() {
  return (
    <div className="h-[42px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[42px] left-0 not-italic text-[#0a0a0a] text-[28px] top-[0.5px] tracking-[0.3828px] whitespace-nowrap">1,247</p>
    </div>
  );
}

function Container9() {
  return (
    <div className="h-[65.5px] relative shrink-0 w-[74.414px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start relative size-full">
        <Paragraph4 />
        <Paragraph5 />
      </div>
    </div>
  );
}

function Icon6() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g clipPath="url(#clip0_1_721)" id="Icon">
          <path d={svgPaths.p32514c00} id="Vector" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p2734ea00} id="Vector_2" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p24a52d80} id="Vector_3" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
        <defs>
          <clipPath id="clip0_1_721">
            <rect fill="white" height="20" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container10() {
  return (
    <div className="bg-[#ececf0] relative rounded-[16777200px] shrink-0 size-[44px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon6 />
      </div>
    </div>
  );
}

function FEe5() {
  return (
    <div className="content-stretch flex h-[65.5px] items-center justify-between relative shrink-0 w-full" data-name="fEe">
      <Container9 />
      <Container10 />
    </div>
  );
}

function Icon7() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p154e6c80} id="Vector" stroke="var(--stroke-0, #009966)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p22879fc0} id="Vector_2" stroke="var(--stroke-0, #009966)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Text5() {
  return (
    <div className="h-[19.5px] relative shrink-0 w-[44.93px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[19.5px] left-0 not-italic text-[#096] text-[13px] top-px tracking-[-0.0762px] whitespace-nowrap">+12.5%</p>
      </div>
    </div>
  );
}

function Text6() {
  return (
    <div className="h-[19.5px] relative shrink-0 w-[95.508px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[19.5px] left-0 not-italic text-[#717182] text-[13px] top-px tracking-[-0.0762px] whitespace-nowrap">from last month</p>
      </div>
    </div>
  );
}

function FEe6() {
  return (
    <div className="content-stretch flex gap-[4px] h-[19.5px] items-center relative shrink-0 w-full" data-name="fEe">
      <Icon7 />
      <Text5 />
      <Text6 />
    </div>
  );
}

function Ri2() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-[297.75px]" data-name="Ri">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-start pt-[24px] px-[24px] relative size-full">
        <FEe5 />
        <FEe6 />
      </div>
    </div>
  );
}

function Li2() {
  return (
    <div className="bg-white col-3 content-stretch flex flex-col items-start justify-self-stretch p-px relative rounded-[14px] row-1 self-stretch shrink-0" data-name="Li">
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <Ri2 />
    </div>
  );
}

function Paragraph6() {
  return (
    <div className="h-[19.5px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[19.5px] left-0 not-italic text-[#717182] text-[13px] top-px tracking-[-0.0762px] whitespace-nowrap">Conversion Rate</p>
    </div>
  );
}

function Paragraph7() {
  return (
    <div className="h-[42px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[42px] left-0 not-italic text-[#0a0a0a] text-[28px] top-[0.5px] tracking-[0.3828px] whitespace-nowrap">3.24%</p>
    </div>
  );
}

function Container11() {
  return (
    <div className="h-[65.5px] relative shrink-0 w-[98.883px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start relative size-full">
        <Paragraph6 />
        <Paragraph7 />
      </div>
    </div>
  );
}

function Icon8() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.p3c797180} id="Vector" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p3ac0b600} id="Vector_2" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function Container12() {
  return (
    <div className="bg-[#ececf0] relative rounded-[16777200px] shrink-0 size-[44px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon8 />
      </div>
    </div>
  );
}

function FEe7() {
  return (
    <div className="content-stretch flex h-[65.5px] items-center justify-between relative shrink-0 w-full" data-name="fEe">
      <Container11 />
      <Container12 />
    </div>
  );
}

function Icon9() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p3c08db00} id="Vector" stroke="var(--stroke-0, #FB2C36)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p331ef140} id="Vector_2" stroke="var(--stroke-0, #FB2C36)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Text7() {
  return (
    <div className="h-[19.5px] relative shrink-0 w-[34.945px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[19.5px] left-0 not-italic text-[#fb2c36] text-[13px] top-px tracking-[-0.0762px] whitespace-nowrap">-2.1%</p>
      </div>
    </div>
  );
}

function Text8() {
  return (
    <div className="h-[19.5px] relative shrink-0 w-[95.508px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[19.5px] left-0 not-italic text-[#717182] text-[13px] top-px tracking-[-0.0762px] whitespace-nowrap">from last month</p>
      </div>
    </div>
  );
}

function FEe8() {
  return (
    <div className="content-stretch flex gap-[4px] h-[19.5px] items-center relative shrink-0 w-full" data-name="fEe">
      <Icon9 />
      <Text7 />
      <Text8 />
    </div>
  );
}

function Ri3() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-[297.75px]" data-name="Ri">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-start pt-[24px] px-[24px] relative size-full">
        <FEe7 />
        <FEe8 />
      </div>
    </div>
  );
}

function Li3() {
  return (
    <div className="bg-white col-4 content-stretch flex flex-col items-start justify-self-stretch p-px relative rounded-[14px] row-1 self-stretch shrink-0" data-name="Li">
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <Ri3 />
    </div>
  );
}

function Container4() {
  return (
    <div className="gap-x-[16px] gap-y-[16px] grid grid-cols-[repeat(4,minmax(0,1fr))] grid-rows-[repeat(1,minmax(0,1fr))] h-[147px] relative shrink-0 w-full" data-name="Container">
      <Li />
      <Li1 />
      <Li2 />
      <Li3 />
    </div>
  );
}

function Ls() {
  return (
    <div className="col-1 justify-self-stretch relative row-1 self-stretch shrink-0" data-name="Ls">
      <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[16px] left-0 not-italic text-[#0a0a0a] text-[16px] top-[-0.5px] tracking-[-0.3125px] whitespace-nowrap">Revenue Overview</p>
    </div>
  );
}

function Ic() {
  return (
    <div className="col-1 justify-self-stretch relative row-2 self-stretch shrink-0" data-name="Ic">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[24px] left-0 not-italic text-[#717182] text-[16px] top-[-0.5px] tracking-[-0.3125px] whitespace-nowrap">Monthly revenue for the current year</p>
    </div>
  );
}

function Is() {
  return (
    <div className="absolute gap-x-[6px] gap-y-[6px] grid grid-cols-[repeat(1,minmax(0,1fr))] grid-rows-[__minmax(0,16fr)_minmax(0,1fr)] h-[70px] left-0 pt-[24px] px-[24px] top-0 w-[824px]" data-name="Is">
      <Ls />
      <Ic />
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute inset-[1.67%_0.64%_11.67%_8.38%]" data-name="Group">
      <div className="absolute inset-[-0.19%_0]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 706 261">
          <g id="Group">
            <path d="M0 260.5H706" id="Vector" stroke="var(--stroke-0, black)" strokeDasharray="3 3" strokeOpacity="0.1" />
            <path d="M0 195.5H706" id="Vector_2" stroke="var(--stroke-0, black)" strokeDasharray="3 3" strokeOpacity="0.1" />
            <path d="M0 130.5H706" id="Vector_3" stroke="var(--stroke-0, black)" strokeDasharray="3 3" strokeOpacity="0.1" />
            <path d="M0 65.5H706" id="Vector_4" stroke="var(--stroke-0, black)" strokeDasharray="3 3" strokeOpacity="0.1" />
            <path d="M0 0.5H706" id="Vector_5" stroke="var(--stroke-0, black)" strokeDasharray="3 3" strokeOpacity="0.1" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Group2() {
  return (
    <div className="absolute inset-[1.67%_0.64%_11.67%_8.38%]" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 707 260">
        <g id="Group">
          <path d="M0.5 0V260" id="Vector" stroke="var(--stroke-0, black)" strokeDasharray="3 3" strokeOpacity="0.1" />
          <path d="M64.6818 0V260" id="Vector_2" stroke="var(--stroke-0, black)" strokeDasharray="3 3" strokeOpacity="0.1" />
          <path d="M128.864 0V260" id="Vector_3" stroke="var(--stroke-0, black)" strokeDasharray="3 3" strokeOpacity="0.1" />
          <path d="M193.045 0V260" id="Vector_4" stroke="var(--stroke-0, black)" strokeDasharray="3 3" strokeOpacity="0.1" />
          <path d="M257.227 0V260" id="Vector_5" stroke="var(--stroke-0, black)" strokeDasharray="3 3" strokeOpacity="0.1" />
          <path d="M321.409 0V260" id="Vector_6" stroke="var(--stroke-0, black)" strokeDasharray="3 3" strokeOpacity="0.1" />
          <path d="M385.591 0V260" id="Vector_7" stroke="var(--stroke-0, black)" strokeDasharray="3 3" strokeOpacity="0.1" />
          <path d="M449.773 0V260" id="Vector_8" stroke="var(--stroke-0, black)" strokeDasharray="3 3" strokeOpacity="0.1" />
          <path d="M513.955 0V260" id="Vector_9" stroke="var(--stroke-0, black)" strokeDasharray="3 3" strokeOpacity="0.1" />
          <path d="M578.136 0V260" id="Vector_10" stroke="var(--stroke-0, black)" strokeDasharray="3 3" strokeOpacity="0.1" />
          <path d="M642.318 0V260" id="Vector_11" stroke="var(--stroke-0, black)" strokeDasharray="3 3" strokeOpacity="0.1" />
          <path d="M706.5 0V260" id="Vector_12" stroke="var(--stroke-0, black)" strokeDasharray="3 3" strokeOpacity="0.1" />
        </g>
      </svg>
    </div>
  );
}

function Group() {
  return (
    <div className="absolute contents inset-[1.67%_0.64%_11.67%_8.38%]" data-name="Group">
      <Group1 />
      <Group2 />
    </div>
  );
}

function Group5() {
  return (
    <div className="absolute contents inset-[89.84%_90.27%_5.16%_7.02%]" data-name="Group">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[89.84%_90.27%_5.16%_7.02%] leading-[normal] not-italic text-[#717182] text-[12px] text-center whitespace-nowrap">Jan</p>
    </div>
  );
}

function Group6() {
  return (
    <div className="absolute contents inset-[89.84%_82%_5.16%_15.29%]" data-name="Group">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[89.84%_82%_5.16%_15.29%] leading-[normal] not-italic text-[#717182] text-[12px] text-center whitespace-nowrap">Feb</p>
    </div>
  );
}

function Group7() {
  return (
    <div className="absolute contents inset-[89.84%_73.66%_5.16%_23.5%]" data-name="Group">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[89.84%_73.66%_5.16%_23.5%] leading-[normal] not-italic text-[#717182] text-[12px] text-center whitespace-nowrap">Mar</p>
    </div>
  );
}

function Group8() {
  return (
    <div className="absolute contents inset-[89.84%_65.52%_5.16%_31.9%]" data-name="Group">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[89.84%_65.52%_5.16%_31.9%] leading-[normal] not-italic text-[#717182] text-[12px] text-center whitespace-nowrap">Apr</p>
    </div>
  );
}

function Group9() {
  return (
    <div className="absolute contents inset-[89.84%_56.99%_5.16%_39.91%]" data-name="Group">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[89.84%_56.99%_5.16%_39.91%] leading-[normal] not-italic text-[#717182] text-[12px] text-center whitespace-nowrap">May</p>
    </div>
  );
}

function Group10() {
  return (
    <div className="absolute contents inset-[89.84%_48.92%_5.16%_48.38%]" data-name="Group">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[89.84%_48.92%_5.16%_48.38%] leading-[normal] not-italic text-[#717182] text-[12px] text-center whitespace-nowrap">Jun</p>
    </div>
  );
}

function Group11() {
  return (
    <div className="absolute contents inset-[89.84%_40.9%_5.16%_56.91%]" data-name="Group">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[89.84%_40.9%_5.16%_56.91%] leading-[normal] not-italic text-[#717182] text-[12px] text-center whitespace-nowrap">Jul</p>
    </div>
  );
}

function Group12() {
  return (
    <div className="absolute contents inset-[89.84%_32.25%_5.16%_64.79%]" data-name="Group">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[89.84%_32.25%_5.16%_64.79%] leading-[normal] not-italic text-[#717182] text-[12px] text-center whitespace-nowrap">Aug</p>
    </div>
  );
}

function Group13() {
  return (
    <div className="absolute contents inset-[89.84%_24.04%_5.16%_73.13%]" data-name="Group">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[89.84%_24.04%_5.16%_73.13%] leading-[normal] not-italic text-[#717182] text-[12px] text-center whitespace-nowrap">Sep</p>
    </div>
  );
}

function Group14() {
  return (
    <div className="absolute contents inset-[89.84%_15.83%_5.16%_81.46%]" data-name="Group">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[89.84%_15.83%_5.16%_81.46%] leading-[normal] not-italic text-[#717182] text-[12px] text-center whitespace-nowrap">Oct</p>
    </div>
  );
}

function Group15() {
  return (
    <div className="absolute contents inset-[89.84%_7.43%_5.16%_89.6%]" data-name="Group">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[89.84%_7.43%_5.16%_89.6%] leading-[normal] not-italic text-[#717182] text-[12px] text-center whitespace-nowrap">Nov</p>
    </div>
  );
}

function Group16() {
  return (
    <div className="absolute contents inset-[89.84%_-0.05%_5.16%_97.08%]" data-name="Group">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[89.84%_-0.05%_5.16%_97.08%] leading-[normal] not-italic text-[#717182] text-[12px] text-center whitespace-nowrap">Dec</p>
    </div>
  );
}

function Group4() {
  return (
    <div className="absolute contents inset-[89.84%_-0.05%_5.16%_7.02%]" data-name="Group">
      <Group5 />
      <Group6 />
      <Group7 />
      <Group8 />
      <Group9 />
      <Group10 />
      <Group11 />
      <Group12 />
      <Group13 />
      <Group14 />
      <Group15 />
      <Group16 />
    </div>
  );
}

function Group3() {
  return (
    <div className="absolute contents inset-[89.84%_-0.05%_5.16%_7.02%]" data-name="Group">
      <Group4 />
    </div>
  );
}

function Group19() {
  return (
    <div className="absolute contents inset-[85.75%_92.65%_9.25%_4.51%]" data-name="Group">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[85.75%_92.65%_9.25%_4.51%] leading-[normal] not-italic text-[#717182] text-[12px] text-right whitespace-nowrap">$0k</p>
    </div>
  );
}

function Group20() {
  return (
    <div className="absolute contents inset-[64.09%_92.65%_30.91%_4.51%]" data-name="Group">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[64.09%_92.65%_30.91%_4.51%] leading-[normal] not-italic text-[#717182] text-[12px] text-right whitespace-nowrap">$3k</p>
    </div>
  );
}

function Group21() {
  return (
    <div className="absolute contents inset-[42.42%_92.65%_52.58%_4.51%]" data-name="Group">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[42.42%_92.65%_52.58%_4.51%] leading-[normal] not-italic text-[#717182] text-[12px] text-right whitespace-nowrap">$6k</p>
    </div>
  );
}

function Group22() {
  return (
    <div className="absolute contents inset-[20.75%_92.65%_74.25%_4.51%]" data-name="Group">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[20.75%_92.65%_74.25%_4.51%] leading-[normal] not-italic text-[#717182] text-[12px] text-right whitespace-nowrap">$9k</p>
    </div>
  );
}

function Group23() {
  return (
    <div className="absolute contents inset-[0.42%_92.65%_94.58%_3.74%]" data-name="Group">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[0.42%_92.65%_94.58%_3.74%] leading-[normal] not-italic text-[#717182] text-[12px] text-right whitespace-nowrap">$12k</p>
    </div>
  );
}

function Group18() {
  return (
    <div className="absolute contents inset-[0.42%_92.65%_9.25%_3.74%]" data-name="Group">
      <Group19 />
      <Group20 />
      <Group21 />
      <Group22 />
      <Group23 />
    </div>
  );
}

function Group17() {
  return (
    <div className="absolute contents inset-[0.42%_92.65%_9.25%_3.74%]" data-name="Group">
      <Group18 />
    </div>
  );
}

function Group27() {
  return (
    <div className="absolute inset-[7.44%_0.64%_11.67%_8.38%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_-22.333px] mask-size-[706px_267px]" data-name="Group" style={{ maskImage: `url('${imgGroup}')` }}>
      <div className="absolute inset-[-0.34%_0_0_0]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 707.208 243.483">
          <g id="Group">
            <path d={svgPaths.p2b1f27f0} fill="url(#paint0_linear_1_754)" id="Vector" />
            <path d={svgPaths.p193fe180} id="Vector_2" stroke="var(--stroke-0, #F54900)" strokeWidth="2" />
          </g>
          <defs>
            <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_754" x1="0.629506" x2="0.629506" y1="0.815792" y2="243.483">
              <stop offset="0.05" stopOpacity="0.3" />
              <stop offset="0.95" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
}

function Group26() {
  return (
    <div className="absolute contents inset-[7.44%_0.64%_11.67%_8.38%]" data-name="Group">
      <Group27 />
    </div>
  );
}

function ClipPathGroup() {
  return (
    <div className="absolute contents inset-[0_0.64%_11%_8.38%]" data-name="Clip path group">
      <Group26 />
    </div>
  );
}

function Group25() {
  return (
    <div className="absolute contents inset-[0_0.64%_11%_8.38%]" data-name="Group">
      <ClipPathGroup />
    </div>
  );
}

function Group24() {
  return (
    <div className="absolute contents inset-[0_0.64%_11%_8.38%]" data-name="Group">
      <Group25 />
    </div>
  );
}

function Xt() {
  return (
    <div className="absolute h-[300px] left-0 overflow-clip top-0 w-[776px]" data-name="XT">
      <Group />
      <Group3 />
      <Group17 />
      <Group24 />
    </div>
  );
}

function AreaChart() {
  return (
    <div className="absolute h-[300px] left-[24px] top-[94px] w-[776px]" data-name="AreaChart">
      <Xt />
    </div>
  );
}

function Li4() {
  return (
    <div className="absolute bg-white border border-[rgba(0,0,0,0.1)] border-solid h-[420px] left-0 rounded-[14px] top-0 w-[826px]" data-name="Li">
      <Is />
      <AreaChart />
    </div>
  );
}

function Ls1() {
  return (
    <div className="col-1 justify-self-stretch relative row-1 self-stretch shrink-0" data-name="Ls">
      <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[16px] left-0 not-italic text-[#0a0a0a] text-[16px] top-[-0.5px] tracking-[-0.3125px] whitespace-nowrap">Weekly Sales</p>
    </div>
  );
}

function Ic1() {
  return (
    <div className="col-1 justify-self-stretch relative row-2 self-stretch shrink-0" data-name="Ic">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[24px] left-0 not-italic text-[#717182] text-[16px] top-[-0.5px] tracking-[-0.3125px] whitespace-nowrap">Sales performance this week</p>
    </div>
  );
}

function Is1() {
  return (
    <div className="absolute gap-x-[6px] gap-y-[6px] grid grid-cols-[repeat(1,minmax(0,1fr))] grid-rows-[__minmax(0,16fr)_minmax(0,1fr)] h-[70px] left-0 pt-[24px] px-[24px] top-0 w-[403px]" data-name="Is">
      <Ls1 />
      <Ic1 />
    </div>
  );
}

function Group29() {
  return (
    <div className="absolute inset-[1.67%_1.41%_11.67%_18.31%]" data-name="Group">
      <div className="absolute inset-[-0.19%_0]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 285 261">
          <g id="Group">
            <path d="M0 260.5H285" id="Vector" stroke="var(--stroke-0, black)" strokeDasharray="3 3" strokeOpacity="0.1" />
            <path d="M0 195.5H285" id="Vector_2" stroke="var(--stroke-0, black)" strokeDasharray="3 3" strokeOpacity="0.1" />
            <path d="M0 130.5H285" id="Vector_3" stroke="var(--stroke-0, black)" strokeDasharray="3 3" strokeOpacity="0.1" />
            <path d="M0 65.5H285" id="Vector_4" stroke="var(--stroke-0, black)" strokeDasharray="3 3" strokeOpacity="0.1" />
            <path d="M0 0.5H285" id="Vector_5" stroke="var(--stroke-0, black)" strokeDasharray="3 3" strokeOpacity="0.1" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Group30() {
  return (
    <div className="absolute inset-[1.67%_1.41%_11.67%_18.31%]" data-name="Group">
      <div className="absolute inset-[0_-0.18%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 286 260">
          <g id="Group">
            <path d="M20.8571 0V260" id="Vector" stroke="var(--stroke-0, black)" strokeDasharray="3 3" strokeOpacity="0.1" />
            <path d="M61.5714 0V260" id="Vector_2" stroke="var(--stroke-0, black)" strokeDasharray="3 3" strokeOpacity="0.1" />
            <path d="M102.286 0V260" id="Vector_3" stroke="var(--stroke-0, black)" strokeDasharray="3 3" strokeOpacity="0.1" />
            <path d="M143 0V260" id="Vector_4" stroke="var(--stroke-0, black)" strokeDasharray="3 3" strokeOpacity="0.1" />
            <path d="M183.714 0V260" id="Vector_5" stroke="var(--stroke-0, black)" strokeDasharray="3 3" strokeOpacity="0.1" />
            <path d="M224.429 0V260" id="Vector_6" stroke="var(--stroke-0, black)" strokeDasharray="3 3" strokeOpacity="0.1" />
            <path d="M265.143 0V260" id="Vector_7" stroke="var(--stroke-0, black)" strokeDasharray="3 3" strokeOpacity="0.1" />
            <path d="M0.5 0V260" id="Vector_8" stroke="var(--stroke-0, black)" strokeDasharray="3 3" strokeOpacity="0.1" />
            <path d="M285.5 0V260" id="Vector_9" stroke="var(--stroke-0, black)" strokeDasharray="3 3" strokeOpacity="0.1" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Group28() {
  return (
    <div className="absolute contents inset-[1.67%_1.41%_11.67%_18.31%]" data-name="Group">
      <Group29 />
      <Group30 />
    </div>
  );
}

function Group33() {
  return (
    <div className="absolute contents inset-[89.84%_72.43%_5.16%_20.52%]" data-name="Group">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[89.84%_72.43%_5.16%_20.52%] leading-[normal] not-italic text-[#717182] text-[12px] text-center whitespace-nowrap">Mon</p>
    </div>
  );
}

function Group34() {
  return (
    <div className="absolute contents inset-[89.84%_61.53%_5.16%_32.56%]" data-name="Group">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[89.84%_61.53%_5.16%_32.56%] leading-[normal] not-italic text-[#717182] text-[12px] text-center whitespace-nowrap">Tue</p>
    </div>
  );
}

function Group35() {
  return (
    <div className="absolute contents inset-[89.84%_49.36%_5.16%_43.32%]" data-name="Group">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[89.84%_49.36%_5.16%_43.32%] leading-[normal] not-italic text-[#717182] text-[12px] text-center whitespace-nowrap">Wed</p>
    </div>
  );
}

function Group36() {
  return (
    <div className="absolute contents inset-[89.84%_38.45%_5.16%_55.35%]" data-name="Group">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[89.84%_38.45%_5.16%_55.35%] leading-[normal] not-italic text-[#717182] text-[12px] text-center whitespace-nowrap">Thu</p>
    </div>
  );
}

function Group37() {
  return (
    <div className="absolute contents inset-[89.84%_27.97%_5.16%_67.81%]" data-name="Group">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[89.84%_27.97%_5.16%_67.81%] leading-[normal] not-italic text-[#717182] text-[12px] text-center whitespace-nowrap">Fri</p>
    </div>
  );
}

function Group38() {
  return (
    <div className="absolute contents inset-[89.84%_15.94%_5.16%_78.71%]" data-name="Group">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[89.84%_15.94%_5.16%_78.71%] leading-[normal] not-italic text-[#717182] text-[12px] text-center whitespace-nowrap">Sat</p>
    </div>
  );
}

function Group39() {
  return (
    <div className="absolute contents inset-[89.84%_4.04%_5.16%_89.76%]" data-name="Group">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[89.84%_4.04%_5.16%_89.76%] leading-[normal] not-italic text-[#717182] text-[12px] text-center whitespace-nowrap">Sun</p>
    </div>
  );
}

function Group32() {
  return (
    <div className="absolute contents inset-[89.84%_4.04%_5.16%_20.52%]" data-name="Group">
      <Group33 />
      <Group34 />
      <Group35 />
      <Group36 />
      <Group37 />
      <Group38 />
      <Group39 />
    </div>
  );
}

function Group31() {
  return (
    <div className="absolute contents inset-[89.84%_4.04%_5.16%_20.52%]" data-name="Group">
      <Group32 />
    </div>
  );
}

function Group42() {
  return (
    <div className="absolute contents inset-[85.75%_83.94%_9.25%_13.8%]" data-name="Group">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[85.75%_83.94%_9.25%_13.8%] leading-[normal] not-italic text-[#717182] text-[12px] text-right whitespace-nowrap">0</p>
    </div>
  );
}

function Group43() {
  return (
    <div className="absolute contents inset-[64.09%_83.94%_30.91%_9.58%]" data-name="Group">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[64.09%_83.94%_30.91%_9.58%] leading-[normal] not-italic text-[#717182] text-[12px] text-right whitespace-nowrap">200</p>
    </div>
  );
}

function Group44() {
  return (
    <div className="absolute contents inset-[42.42%_83.94%_52.58%_9.58%]" data-name="Group">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[42.42%_83.94%_52.58%_9.58%] leading-[normal] not-italic text-[#717182] text-[12px] text-right whitespace-nowrap">400</p>
    </div>
  );
}

function Group45() {
  return (
    <div className="absolute contents inset-[20.75%_83.94%_74.25%_9.58%]" data-name="Group">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[20.75%_83.94%_74.25%_9.58%] leading-[normal] not-italic text-[#717182] text-[12px] text-right whitespace-nowrap">600</p>
    </div>
  );
}

function Group46() {
  return (
    <div className="absolute contents inset-[0.42%_83.94%_94.58%_9.58%]" data-name="Group">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[0.42%_83.94%_94.58%_9.58%] leading-[normal] not-italic text-[#717182] text-[12px] text-right whitespace-nowrap">800</p>
    </div>
  );
}

function Group41() {
  return (
    <div className="absolute contents inset-[0.42%_83.94%_9.25%_9.58%]" data-name="Group">
      <Group42 />
      <Group43 />
      <Group44 />
      <Group45 />
      <Group46 />
    </div>
  );
}

function Group40() {
  return (
    <div className="absolute contents inset-[0.42%_83.94%_9.25%_9.58%]" data-name="Group">
      <Group41 />
    </div>
  );
}

function Group50() {
  return (
    <div className="absolute inset-[53.67%_71.53%_11.67%_19.46%]" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 104">
        <g id="Group">
          <path d={svgPaths.p10043a80} fill="var(--fill-0, #009689)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group51() {
  return (
    <div className="absolute inset-[39.58%_60.06%_11.67%_30.93%]" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 146.25">
        <g id="Group">
          <path d={svgPaths.p36d2dc00} fill="var(--fill-0, #009689)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group52() {
  return (
    <div className="absolute inset-[47.17%_48.59%_11.67%_42.39%]" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 123.5">
        <g id="Group">
          <path d={svgPaths.p246d4dc0} fill="var(--fill-0, #009689)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group53() {
  return (
    <div className="absolute inset-[32%_37.12%_11.67%_53.86%]" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 169">
        <g id="Group">
          <path d={svgPaths.p4543000} fill="var(--fill-0, #009689)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group54() {
  return (
    <div className="absolute inset-[22.25%_25.65%_11.67%_65.33%]" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 198.25">
        <g id="Group">
          <path d={svgPaths.p14ab1820} fill="var(--fill-0, #009689)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group55() {
  return (
    <div className="absolute inset-[36.33%_14.19%_11.67%_76.8%]" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 156">
        <g id="Group">
          <path d={svgPaths.p357cf280} fill="var(--fill-0, #009689)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group56() {
  return (
    <div className="absolute inset-[56.92%_2.72%_11.67%_88.27%]" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 94.25">
        <g id="Group">
          <path d={svgPaths.p2abba300} fill="var(--fill-0, #009689)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group49() {
  return (
    <div className="absolute contents inset-[22.25%_2.72%_11.67%_19.46%]" data-name="Group">
      <Group50 />
      <Group51 />
      <Group52 />
      <Group53 />
      <Group54 />
      <Group55 />
      <Group56 />
    </div>
  );
}

function Group48() {
  return (
    <div className="absolute contents inset-[22.25%_2.72%_11.67%_19.46%]" data-name="Group">
      <Group49 />
    </div>
  );
}

function Group47() {
  return (
    <div className="absolute contents inset-[22.25%_2.72%_11.67%_19.46%]" data-name="Group">
      <Group48 />
    </div>
  );
}

function Xt1() {
  return (
    <div className="absolute h-[300px] left-0 overflow-clip top-0 w-[355px]" data-name="XT">
      <Group28 />
      <Group31 />
      <Group40 />
      <Group47 />
    </div>
  );
}

function BarChart() {
  return (
    <div className="absolute h-[300px] left-[24px] top-[94px] w-[355px]" data-name="BarChart">
      <Xt1 />
    </div>
  );
}

function Li5() {
  return (
    <div className="absolute bg-white border border-[rgba(0,0,0,0.1)] border-solid h-[420px] left-[842px] rounded-[14px] top-0 w-[405px]" data-name="Li">
      <Is1 />
      <BarChart />
    </div>
  );
}

function Container13() {
  return (
    <div className="h-[420px] relative shrink-0 w-full" data-name="Container">
      <Li4 />
      <Li5 />
    </div>
  );
}

function Ls2() {
  return (
    <div className="col-1 justify-self-stretch relative row-1 self-stretch shrink-0" data-name="Ls">
      <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[16px] left-0 not-italic text-[#0a0a0a] text-[16px] top-[-0.5px] tracking-[-0.3125px] whitespace-nowrap">Recent Orders</p>
    </div>
  );
}

function Ic2() {
  return (
    <div className="col-1 justify-self-stretch relative row-2 self-stretch shrink-0" data-name="Ic">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[24px] left-0 not-italic text-[#717182] text-[16px] top-[-0.5px] tracking-[-0.3125px] whitespace-nowrap">Latest transactions from your store</p>
    </div>
  );
}

function Is2() {
  return (
    <div className="absolute gap-x-[6px] gap-y-[6px] grid grid-cols-[repeat(1,minmax(0,1fr))] grid-rows-[__minmax(0,16fr)_minmax(0,1fr)] h-[70px] left-px pt-[24px] px-[24px] top-px w-[1245px]" data-name="Is">
      <Ls2 />
      <Ic2 />
    </div>
  );
}

function HeaderCell() {
  return (
    <div className="absolute h-[32px] left-0 top-0 w-[144.727px]" data-name="Header Cell">
      <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[19.5px] left-0 not-italic text-[#717182] text-[13px] top-px tracking-[-0.0762px] whitespace-nowrap">Order</p>
    </div>
  );
}

function HeaderCell1() {
  return (
    <div className="absolute h-[32px] left-[144.73px] top-0 w-[558.344px]" data-name="Header Cell">
      <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[19.5px] left-0 not-italic text-[#717182] text-[13px] top-px tracking-[-0.0762px] whitespace-nowrap">Customer</p>
    </div>
  );
}

function HeaderCell2() {
  return (
    <div className="absolute h-[32px] left-[703.07px] top-0 w-[295.961px]" data-name="Header Cell">
      <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[19.5px] left-0 not-italic text-[#717182] text-[13px] top-px tracking-[-0.0762px] whitespace-nowrap">Status</p>
    </div>
  );
}

function HeaderCell3() {
  return (
    <div className="absolute h-[32px] left-[999.03px] top-0 w-[197.969px]" data-name="Header Cell">
      <p className="-translate-x-full absolute font-['Inter:Bold',sans-serif] font-bold leading-[19.5px] left-[198.05px] not-italic text-[#717182] text-[13px] text-right top-px tracking-[-0.0762px] whitespace-nowrap">Amount</p>
    </div>
  );
}

function TableRow() {
  return (
    <div className="absolute border-[rgba(0,0,0,0.1)] border-b border-solid h-[32px] left-0 top-0 w-[1197px]" data-name="Table Row">
      <HeaderCell />
      <HeaderCell1 />
      <HeaderCell2 />
      <HeaderCell3 />
    </div>
  );
}

function TableHeader() {
  return (
    <div className="absolute h-[32px] left-0 top-0 w-[1197px]" data-name="Table Header">
      <TableRow />
    </div>
  );
}

function TableCell() {
  return (
    <div className="absolute h-[64px] left-0 top-0 w-[144.727px]" data-name="Table Cell">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[19.5px] left-0 not-italic text-[#717182] text-[13px] top-[23.25px] tracking-[-0.0762px] whitespace-nowrap">#3210</p>
    </div>
  );
}

function Paragraph8() {
  return (
    <div className="h-[21px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[21px] left-0 not-italic text-[#0a0a0a] text-[14px] top-0 tracking-[-0.1504px] whitespace-nowrap">Olivia Martin</p>
    </div>
  );
}

function Paragraph9() {
  return (
    <div className="h-[18px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[18px] left-0 not-italic text-[#717182] text-[12px] top-px whitespace-nowrap">olivia@email.com</p>
    </div>
  );
}

function Container15() {
  return (
    <div className="absolute content-stretch flex flex-col h-[39px] items-start left-[44px] top-0 w-[97.688px]" data-name="Container">
      <Paragraph8 />
      <Paragraph9 />
    </div>
  );
}

function PrimitiveImg1() {
  return (
    <div className="flex-[1_0_0] h-[32px] min-h-px min-w-px relative" data-name="Primitive.img">
      <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPrimitiveImg1} />
    </div>
  );
}

function PrimitiveSpan1() {
  return (
    <div className="absolute content-stretch flex items-start left-0 overflow-clip rounded-[16777200px] size-[32px] top-[3.5px]" data-name="Primitive.span">
      <PrimitiveImg1 />
    </div>
  );
}

function Container14() {
  return (
    <div className="absolute h-[39px] left-0 top-[12.5px] w-[558.344px]" data-name="Container">
      <Container15 />
      <PrimitiveSpan1 />
    </div>
  );
}

function TableCell1() {
  return (
    <div className="absolute h-[64px] left-[144.73px] top-0 w-[558.344px]" data-name="Table Cell">
      <Container14 />
    </div>
  );
}

function Text9() {
  return (
    <div className="absolute bg-[#d0fae5] h-[22px] left-0 rounded-[16777200px] top-[22.25px] w-[81.836px]" data-name="Text">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[18px] left-[10px] not-italic text-[#007a55] text-[12px] top-[3px] whitespace-nowrap">Completed</p>
    </div>
  );
}

function TableCell2() {
  return (
    <div className="absolute h-[64px] left-[703.07px] top-0 w-[295.961px]" data-name="Table Cell">
      <Text9 />
    </div>
  );
}

function TableCell3() {
  return (
    <div className="absolute h-[64px] left-[999.03px] top-0 w-[197.969px]" data-name="Table Cell">
      <p className="-translate-x-full absolute font-['Inter:Regular',sans-serif] font-normal leading-[21px] left-[198.25px] not-italic text-[#0a0a0a] text-[14px] text-right top-[21.5px] tracking-[-0.1504px] whitespace-nowrap">$316.00</p>
    </div>
  );
}

function TableRow1() {
  return (
    <div className="absolute border-[rgba(0,0,0,0.1)] border-b border-solid h-[64px] left-0 top-0 w-[1197px]" data-name="Table Row">
      <TableCell />
      <TableCell1 />
      <TableCell2 />
      <TableCell3 />
    </div>
  );
}

function TableCell4() {
  return (
    <div className="absolute h-[64px] left-0 top-0 w-[144.727px]" data-name="Table Cell">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[19.5px] left-0 not-italic text-[#717182] text-[13px] top-[23.25px] tracking-[-0.0762px] whitespace-nowrap">#3209</p>
    </div>
  );
}

function Paragraph10() {
  return (
    <div className="h-[21px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[21px] left-0 not-italic text-[#0a0a0a] text-[14px] top-0 tracking-[-0.1504px] whitespace-nowrap">Jackson Lee</p>
    </div>
  );
}

function Paragraph11() {
  return (
    <div className="h-[18px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[18px] left-0 not-italic text-[#717182] text-[12px] top-px whitespace-nowrap">jackson@email.com</p>
    </div>
  );
}

function Container17() {
  return (
    <div className="absolute content-stretch flex flex-col h-[39px] items-start left-[44px] top-0 w-[111.461px]" data-name="Container">
      <Paragraph10 />
      <Paragraph11 />
    </div>
  );
}

function PrimitiveImg2() {
  return (
    <div className="flex-[1_0_0] h-[32px] min-h-px min-w-px relative" data-name="Primitive.img">
      <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPrimitiveImg2} />
    </div>
  );
}

function PrimitiveSpan2() {
  return (
    <div className="absolute content-stretch flex items-start left-0 overflow-clip rounded-[16777200px] size-[32px] top-[3.5px]" data-name="Primitive.span">
      <PrimitiveImg2 />
    </div>
  );
}

function Container16() {
  return (
    <div className="absolute h-[39px] left-0 top-[12.5px] w-[558.344px]" data-name="Container">
      <Container17 />
      <PrimitiveSpan2 />
    </div>
  );
}

function TableCell5() {
  return (
    <div className="absolute h-[64px] left-[144.73px] top-0 w-[558.344px]" data-name="Table Cell">
      <Container16 />
    </div>
  );
}

function Text10() {
  return (
    <div className="absolute bg-[#fef3c6] h-[22px] left-0 rounded-[16777200px] top-[22.25px] w-[82.406px]" data-name="Text">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[18px] left-[10px] not-italic text-[#bb4d00] text-[12px] top-[3px] whitespace-nowrap">Processing</p>
    </div>
  );
}

function TableCell6() {
  return (
    <div className="absolute h-[64px] left-[703.07px] top-0 w-[295.961px]" data-name="Table Cell">
      <Text10 />
    </div>
  );
}

function TableCell7() {
  return (
    <div className="absolute h-[64px] left-[999.03px] top-0 w-[197.969px]" data-name="Table Cell">
      <p className="-translate-x-full absolute font-['Inter:Regular',sans-serif] font-normal leading-[21px] left-[198.45px] not-italic text-[#0a0a0a] text-[14px] text-right top-[21.5px] tracking-[-0.1504px] whitespace-nowrap">$242.00</p>
    </div>
  );
}

function TableRow2() {
  return (
    <div className="absolute border-[rgba(0,0,0,0.1)] border-b border-solid h-[64px] left-0 top-[64px] w-[1197px]" data-name="Table Row">
      <TableCell4 />
      <TableCell5 />
      <TableCell6 />
      <TableCell7 />
    </div>
  );
}

function TableCell8() {
  return (
    <div className="absolute h-[64px] left-0 top-0 w-[144.727px]" data-name="Table Cell">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[19.5px] left-0 not-italic text-[#717182] text-[13px] top-[23.25px] tracking-[-0.0762px] whitespace-nowrap">#3208</p>
    </div>
  );
}

function Paragraph12() {
  return (
    <div className="h-[21px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[21px] left-0 not-italic text-[#0a0a0a] text-[14px] top-0 tracking-[-0.1504px] whitespace-nowrap">Isabella Nguyen</p>
    </div>
  );
}

function Paragraph13() {
  return (
    <div className="h-[18px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[18px] left-0 not-italic text-[#717182] text-[12px] top-px whitespace-nowrap">isabella@email.com</p>
    </div>
  );
}

function Container19() {
  return (
    <div className="absolute content-stretch flex flex-col h-[39px] items-start left-[44px] top-0 w-[111.297px]" data-name="Container">
      <Paragraph12 />
      <Paragraph13 />
    </div>
  );
}

function PrimitiveImg3() {
  return (
    <div className="flex-[1_0_0] h-[32px] min-h-px min-w-px relative" data-name="Primitive.img">
      <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPrimitiveImg3} />
    </div>
  );
}

function PrimitiveSpan3() {
  return (
    <div className="absolute content-stretch flex items-start left-0 overflow-clip rounded-[16777200px] size-[32px] top-[3.5px]" data-name="Primitive.span">
      <PrimitiveImg3 />
    </div>
  );
}

function Container18() {
  return (
    <div className="absolute h-[39px] left-0 top-[12.5px] w-[558.344px]" data-name="Container">
      <Container19 />
      <PrimitiveSpan3 />
    </div>
  );
}

function TableCell9() {
  return (
    <div className="absolute h-[64px] left-[144.73px] top-0 w-[558.344px]" data-name="Table Cell">
      <Container18 />
    </div>
  );
}

function Text11() {
  return (
    <div className="absolute bg-[#d0fae5] h-[22px] left-0 rounded-[16777200px] top-[22.25px] w-[81.836px]" data-name="Text">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[18px] left-[10px] not-italic text-[#007a55] text-[12px] top-[3px] whitespace-nowrap">Completed</p>
    </div>
  );
}

function TableCell10() {
  return (
    <div className="absolute h-[64px] left-[703.07px] top-0 w-[295.961px]" data-name="Table Cell">
      <Text11 />
    </div>
  );
}

function TableCell11() {
  return (
    <div className="absolute h-[64px] left-[999.03px] top-0 w-[197.969px]" data-name="Table Cell">
      <p className="-translate-x-full absolute font-['Inter:Regular',sans-serif] font-normal leading-[21px] left-[198.77px] not-italic text-[#0a0a0a] text-[14px] text-right top-[21.5px] tracking-[-0.1504px] whitespace-nowrap">$837.00</p>
    </div>
  );
}

function TableRow3() {
  return (
    <div className="absolute border-[rgba(0,0,0,0.1)] border-b border-solid h-[64px] left-0 top-[128px] w-[1197px]" data-name="Table Row">
      <TableCell8 />
      <TableCell9 />
      <TableCell10 />
      <TableCell11 />
    </div>
  );
}

function TableCell12() {
  return (
    <div className="absolute h-[64px] left-0 top-0 w-[144.727px]" data-name="Table Cell">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[19.5px] left-0 not-italic text-[#717182] text-[13px] top-[23.25px] tracking-[-0.0762px] whitespace-nowrap">#3207</p>
    </div>
  );
}

function Paragraph14() {
  return (
    <div className="h-[21px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[21px] left-0 not-italic text-[#0a0a0a] text-[14px] top-0 tracking-[-0.1504px] whitespace-nowrap">William Chen</p>
    </div>
  );
}

function Paragraph15() {
  return (
    <div className="h-[18px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[18px] left-0 not-italic text-[#717182] text-[12px] top-px whitespace-nowrap">william@email.com</p>
    </div>
  );
}

function Container21() {
  return (
    <div className="absolute content-stretch flex flex-col h-[39px] items-start left-[44px] top-0 w-[106.867px]" data-name="Container">
      <Paragraph14 />
      <Paragraph15 />
    </div>
  );
}

function PrimitiveImg4() {
  return (
    <div className="flex-[1_0_0] h-[32px] min-h-px min-w-px relative" data-name="Primitive.img">
      <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPrimitiveImg4} />
    </div>
  );
}

function PrimitiveSpan4() {
  return (
    <div className="absolute content-stretch flex items-start left-0 overflow-clip rounded-[16777200px] size-[32px] top-[3.5px]" data-name="Primitive.span">
      <PrimitiveImg4 />
    </div>
  );
}

function Container20() {
  return (
    <div className="absolute h-[39px] left-0 top-[12.5px] w-[558.344px]" data-name="Container">
      <Container21 />
      <PrimitiveSpan4 />
    </div>
  );
}

function TableCell13() {
  return (
    <div className="absolute h-[64px] left-[144.73px] top-0 w-[558.344px]" data-name="Table Cell">
      <Container20 />
    </div>
  );
}

function Text12() {
  return (
    <div className="absolute bg-[#ffe2e2] h-[22px] left-0 rounded-[16777200px] top-[22.25px] w-[76.086px]" data-name="Text">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[18px] left-[10px] not-italic text-[#c10007] text-[12px] top-[3px] whitespace-nowrap">Cancelled</p>
    </div>
  );
}

function TableCell14() {
  return (
    <div className="absolute h-[64px] left-[703.07px] top-0 w-[295.961px]" data-name="Table Cell">
      <Text12 />
    </div>
  );
}

function TableCell15() {
  return (
    <div className="absolute h-[64px] left-[999.03px] top-0 w-[197.969px]" data-name="Table Cell">
      <p className="-translate-x-full absolute font-['Inter:Regular',sans-serif] font-normal leading-[21px] left-[198.69px] not-italic text-[#0a0a0a] text-[14px] text-right top-[21.5px] tracking-[-0.1504px] whitespace-nowrap">$124.00</p>
    </div>
  );
}

function TableRow4() {
  return (
    <div className="absolute border-[rgba(0,0,0,0.1)] border-b border-solid h-[64px] left-0 top-[192px] w-[1197px]" data-name="Table Row">
      <TableCell12 />
      <TableCell13 />
      <TableCell14 />
      <TableCell15 />
    </div>
  );
}

function TableCell16() {
  return (
    <div className="absolute h-[63.5px] left-0 top-0 w-[144.727px]" data-name="Table Cell">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[19.5px] left-0 not-italic text-[#717182] text-[13px] top-[23.25px] tracking-[-0.0762px] whitespace-nowrap">#3206</p>
    </div>
  );
}

function Paragraph16() {
  return (
    <div className="h-[21px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[21px] left-0 not-italic text-[#0a0a0a] text-[14px] top-0 tracking-[-0.1504px] whitespace-nowrap">Sofia Davis</p>
    </div>
  );
}

function Paragraph17() {
  return (
    <div className="h-[18px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[18px] left-0 not-italic text-[#717182] text-[12px] top-px whitespace-nowrap">sofia@email.com</p>
    </div>
  );
}

function Container23() {
  return (
    <div className="absolute content-stretch flex flex-col h-[39px] items-start left-[44px] top-0 w-[95.813px]" data-name="Container">
      <Paragraph16 />
      <Paragraph17 />
    </div>
  );
}

function PrimitiveImg5() {
  return (
    <div className="flex-[1_0_0] h-[32px] min-h-px min-w-px relative" data-name="Primitive.img">
      <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPrimitiveImg} />
    </div>
  );
}

function PrimitiveSpan5() {
  return (
    <div className="absolute content-stretch flex items-start left-0 overflow-clip rounded-[16777200px] size-[32px] top-[3.5px]" data-name="Primitive.span">
      <PrimitiveImg5 />
    </div>
  );
}

function Container22() {
  return (
    <div className="absolute h-[39px] left-0 top-[12.5px] w-[558.344px]" data-name="Container">
      <Container23 />
      <PrimitiveSpan5 />
    </div>
  );
}

function TableCell17() {
  return (
    <div className="absolute h-[63.5px] left-[144.73px] top-0 w-[558.344px]" data-name="Table Cell">
      <Container22 />
    </div>
  );
}

function Text13() {
  return (
    <div className="absolute bg-[#fef3c6] h-[22px] left-0 rounded-[16777200px] top-[22.25px] w-[82.406px]" data-name="Text">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[18px] left-[10px] not-italic text-[#bb4d00] text-[12px] top-[3px] whitespace-nowrap">Processing</p>
    </div>
  );
}

function TableCell18() {
  return (
    <div className="absolute h-[63.5px] left-[703.07px] top-0 w-[295.961px]" data-name="Table Cell">
      <Text13 />
    </div>
  );
}

function TableCell19() {
  return (
    <div className="absolute h-[63.5px] left-[999.03px] top-0 w-[197.969px]" data-name="Table Cell">
      <p className="-translate-x-full absolute font-['Inter:Regular',sans-serif] font-normal leading-[21px] left-[198.85px] not-italic text-[#0a0a0a] text-[14px] text-right top-[21.5px] tracking-[-0.1504px] whitespace-nowrap">$495.00</p>
    </div>
  );
}

function TableRow5() {
  return (
    <div className="absolute h-[63.5px] left-0 top-[256px] w-[1197px]" data-name="Table Row">
      <TableCell16 />
      <TableCell17 />
      <TableCell18 />
      <TableCell19 />
    </div>
  );
}

function TableBody() {
  return (
    <div className="absolute h-[319.5px] left-0 top-[32px] w-[1197px]" data-name="Table Body">
      <TableRow1 />
      <TableRow2 />
      <TableRow3 />
      <TableRow4 />
      <TableRow5 />
    </div>
  );
}

function FEe9() {
  return (
    <div className="absolute h-[351.5px] left-[25px] overflow-clip top-[95px] w-[1197px]" data-name="fEe">
      <TableHeader />
      <TableBody />
    </div>
  );
}

function Li6() {
  return (
    <div className="bg-white h-[471.5px] relative rounded-[14px] shrink-0 w-full" data-name="Li">
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <Is2 />
      <FEe9 />
    </div>
  );
}

function FEe() {
  return (
    <div className="h-[1086.5px] relative shrink-0 w-[1247px]" data-name="fEe">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[24px] items-start relative size-full">
        <Container4 />
        <Container13 />
        <Li6 />
      </div>
    </div>
  );
}

function MainContent() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-[1295px]" data-name="Main Content">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pl-[24px] pt-[24px] relative size-full">
          <FEe />
        </div>
      </div>
    </div>
  );
}

function Container() {
  return (
    <div className="absolute content-stretch flex flex-col h-[1118px] items-start left-[256px] overflow-clip top-0 w-[1295px]" data-name="Container">
      <Header />
      <MainContent />
    </div>
  );
}

function ImageInnoTaxi() {
  return (
    <div className="relative rounded-[10px] shrink-0 size-[32px]" data-name="Image (InnoTaxi)">
      <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-cover pointer-events-none rounded-[10px] size-full" src={imgImageInnoTaxi} />
    </div>
  );
}

function Text14() {
  return (
    <div className="flex-[1_0_0] h-[24px] min-h-px min-w-px relative" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[0] left-0 not-italic text-[#0a0a0a] text-[16px] top-[-0.5px] tracking-[-0.3125px] whitespace-nowrap">
          <span className="leading-[24px]">Inno</span>
          <span className="leading-[24px] text-[#e53935]">Taxi</span>
        </p>
      </div>
    </div>
  );
}

function Container26() {
  return (
    <div className="h-[32px] relative shrink-0 w-[100.016px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[10px] items-center relative size-full">
        <ImageInnoTaxi />
        <Text14 />
      </div>
    </div>
  );
}

function Container25() {
  return (
    <div className="h-[73px] relative shrink-0 w-[255px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e5e5e5] border-b border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between pb-px pl-[24px] pr-[130.984px] relative size-full">
        <Container26 />
      </div>
    </div>
  );
}

function Icon10() {
  return (
    <div className="absolute left-[12px] size-[20px] top-[12px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.p1fc96a00} id="Vector" stroke="var(--stroke-0, #171717)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p33089d00} id="Vector_2" stroke="var(--stroke-0, #171717)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p49cfa80} id="Vector_3" stroke="var(--stroke-0, #171717)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p1cfbf300} id="Vector_4" stroke="var(--stroke-0, #171717)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function Mue() {
  return (
    <div className="absolute h-[24px] left-[44px] top-[10px] w-[67.672px]" data-name="mue">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[24px] left-0 not-italic text-[#171717] text-[16px] top-[-0.5px] tracking-[-0.3125px] whitespace-nowrap">Overview</p>
    </div>
  );
}

function Mue1() {
  return (
    <div className="absolute bg-[#fef3c6] border border-[#ffd230] border-solid h-[12px] left-[159.98px] rounded-[4px] top-[16px] w-[59.016px]" data-name="mue">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[8px] left-[4px] not-italic text-[#bb4d00] text-[8px] top-[1.5px] tracking-[0.4057px] uppercase whitespace-nowrap">Not Ready</p>
    </div>
  );
}

function Link() {
  return (
    <div className="bg-[#f5f5f5] flex-[1_0_0] min-h-px min-w-px relative rounded-[10px] w-[231px]" data-name="Link">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Icon10 />
        <Mue />
        <Mue1 />
      </div>
    </div>
  );
}

function Container27() {
  return (
    <div className="absolute content-stretch flex flex-col h-[44px] items-start left-[12px] top-[16px] w-[231px]" data-name="Container">
      <Link />
    </div>
  );
}

function Icon11() {
  return (
    <div className="absolute left-[12px] size-[20px] top-[12px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.p25397b80} id="Vector" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p2c4f400} id="Vector_2" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p2241fff0} id="Vector_3" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.pae3c380} id="Vector_4" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function Mue2() {
  return (
    <div className="absolute h-[24px] left-[44px] top-[10px] w-[42.063px]" data-name="mue">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[24px] left-0 not-italic text-[#717182] text-[16px] top-[-0.5px] tracking-[-0.3125px] whitespace-nowrap">Users</p>
    </div>
  );
}

function Mue3() {
  return (
    <div className="absolute bg-[#fef3c6] border border-[#ffd230] border-solid h-[12px] left-[159.98px] rounded-[4px] top-[16px] w-[59.016px]" data-name="mue">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[8px] left-[4px] not-italic text-[#bb4d00] text-[8px] top-[1.5px] tracking-[0.4057px] uppercase whitespace-nowrap">Not Ready</p>
    </div>
  );
}

function Link1() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[10px] w-[231px]" data-name="Link">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Icon11 />
        <Mue2 />
        <Mue3 />
      </div>
    </div>
  );
}

function Container28() {
  return (
    <div className="absolute content-stretch flex flex-col h-[44px] items-start left-[12px] top-[64px] w-[231px]" data-name="Container">
      <Link1 />
    </div>
  );
}

function Icon12() {
  return (
    <div className="absolute left-[12px] size-[20px] top-[12px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g clipPath="url(#clip0_1_706)" id="Icon">
          <path d={svgPaths.p32514c00} id="Vector" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p2734ea00} id="Vector_2" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p24a52d80} id="Vector_3" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
        <defs>
          <clipPath id="clip0_1_706">
            <rect fill="white" height="20" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Mue4() {
  return (
    <div className="absolute h-[24px] left-[44px] top-[10px] w-[49.609px]" data-name="mue">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[24px] left-0 not-italic text-[#717182] text-[16px] top-[-0.5px] tracking-[-0.3125px] whitespace-nowrap">Orders</p>
    </div>
  );
}

function Rn() {
  return (
    <div className="absolute bg-[#e53935] h-[18.5px] left-[113.7px] rounded-[8px] top-[12.75px] w-[26.195px]" data-name="Rn">
      <div className="content-stretch flex items-center justify-center overflow-clip px-[7px] py-px relative rounded-[inherit] size-full">
        <p className="font-['Inter:Medium',sans-serif] font-medium leading-[16.5px] not-italic relative shrink-0 text-[11px] text-white tracking-[0.0645px] whitespace-nowrap">12</p>
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Mue5() {
  return (
    <div className="absolute bg-[#fef3c6] border border-[#ffd230] border-solid h-[12px] left-[159.98px] rounded-[4px] top-[16px] w-[59.016px]" data-name="mue">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[8px] left-[4px] not-italic text-[#bb4d00] text-[8px] top-[1.5px] tracking-[0.4057px] uppercase whitespace-nowrap">Not Ready</p>
    </div>
  );
}

function Link2() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[10px] w-[231px]" data-name="Link">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Icon12 />
        <Mue4 />
        <Rn />
        <Mue5 />
      </div>
    </div>
  );
}

function Container29() {
  return (
    <div className="absolute content-stretch flex flex-col h-[44px] items-start left-[12px] top-[112px] w-[231px]" data-name="Container">
      <Link2 />
    </div>
  );
}

function Icon13() {
  return (
    <div className="absolute left-[12px] size-[20px] top-[12px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.p3fce1400} id="Vector" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d="M5.83333 11.6667H5.84167" id="Vector_2" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d="M14.1667 11.6667H14.175" id="Vector_3" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p283c6680} id="Vector_4" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d="M4.16667 15V16.6667" id="Vector_5" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d="M15.8333 15V16.6667" id="Vector_6" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function Text15() {
  return (
    <div className="absolute h-[24px] left-[44px] top-[10px] w-[52.773px]" data-name="Text">
      <p className="-translate-x-1/2 absolute font-['Inter:Medium',sans-serif] font-medium leading-[24px] left-[26.5px] not-italic text-[#717182] text-[16px] text-center top-[-0.5px] tracking-[-0.3125px] whitespace-nowrap">Drivers</p>
    </div>
  );
}

function Icon14() {
  return (
    <div className="absolute left-[205px] size-[14px] top-[15px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Icon">
          <path d="M3.5 5.25L7 8.75L10.5 5.25" id="Vector" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
        </g>
      </svg>
    </div>
  );
}

function Button1() {
  return (
    <div className="absolute h-[44px] left-0 rounded-[10px] top-0 w-[231px]" data-name="Button">
      <Icon13 />
      <Text15 />
      <Icon14 />
    </div>
  );
}

function Mue6() {
  return <div className="absolute bg-[#717182] left-[12px] opacity-60 rounded-[16777200px] size-[6px] top-[14.75px]" data-name="mue" />;
}

function Link3() {
  return (
    <div className="h-[35.5px] relative rounded-[8px] shrink-0 w-full" data-name="Link">
      <Mue6 />
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[19.5px] left-[26px] not-italic text-[#717182] text-[13px] top-[9px] tracking-[-0.0762px] whitespace-nowrap">Driver List</p>
    </div>
  );
}

function Mue7() {
  return <div className="absolute bg-[#717182] left-[12px] opacity-60 rounded-[16777200px] size-[6px] top-[14.75px]" data-name="mue" />;
}

function Mue8() {
  return (
    <div className="absolute bg-[#fef3c6] border border-[#ffd230] border-solid h-[12px] left-[126.98px] rounded-[4px] top-[11.75px] w-[59.016px]" data-name="mue">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[8px] left-[4px] not-italic text-[#bb4d00] text-[8px] top-[1.5px] tracking-[0.4057px] uppercase whitespace-nowrap">Not Ready</p>
    </div>
  );
}

function Link4() {
  return (
    <div className="h-[35.5px] relative rounded-[8px] shrink-0 w-full" data-name="Link">
      <Mue7 />
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[19.5px] left-[26px] not-italic text-[#717182] text-[13px] top-[9px] tracking-[-0.0762px] whitespace-nowrap">Live</p>
      <Mue8 />
    </div>
  );
}

function Mue9() {
  return <div className="absolute bg-[#717182] left-[12px] opacity-60 rounded-[16777200px] size-[6px] top-[14.75px]" data-name="mue" />;
}

function Link5() {
  return (
    <div className="h-[35.5px] relative rounded-[8px] shrink-0 w-full" data-name="Link">
      <Mue9 />
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[19.5px] left-[26px] not-italic text-[#717182] text-[13px] top-[9px] tracking-[-0.0762px] whitespace-nowrap">Change Request</p>
    </div>
  );
}

function Container31() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[2px] h-[110.5px] items-start left-[16px] pl-[17px] top-[46px] w-[215px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e5e5e5] border-l border-solid inset-0 pointer-events-none" />
      <Link3 />
      <Link4 />
      <Link5 />
    </div>
  );
}

function Container30() {
  return (
    <div className="absolute h-[156.5px] left-[12px] top-[160px] w-[231px]" data-name="Container">
      <Button1 />
      <Container31 />
    </div>
  );
}

function Icon15() {
  return (
    <div className="absolute left-[12px] size-[20px] top-[12px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.p140c1100} id="Vector" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d="M15 14.1667V7.5" id="Vector_2" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d="M10.8333 14.1667V4.16667" id="Vector_3" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d="M6.66667 14.1667V11.6667" id="Vector_4" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function Mue10() {
  return (
    <div className="absolute h-[24px] left-[44px] top-[10px] w-[65.961px]" data-name="mue">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[24px] left-0 not-italic text-[#717182] text-[16px] top-[-0.5px] tracking-[-0.3125px] whitespace-nowrap">Analytics</p>
    </div>
  );
}

function Mue11() {
  return (
    <div className="absolute bg-[#fef3c6] border border-[#ffd230] border-solid h-[12px] left-[159.98px] rounded-[4px] top-[16px] w-[59.016px]" data-name="mue">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[8px] left-[4px] not-italic text-[#bb4d00] text-[8px] top-[1.5px] tracking-[0.4057px] uppercase whitespace-nowrap">Not Ready</p>
    </div>
  );
}

function Link6() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[10px] w-[231px]" data-name="Link">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Icon15 />
        <Mue10 />
        <Mue11 />
      </div>
    </div>
  );
}

function Container32() {
  return (
    <div className="absolute content-stretch flex flex-col h-[44px] items-start left-[12px] top-[320.5px] w-[231px]" data-name="Container">
      <Link6 />
    </div>
  );
}

function Icon16() {
  return (
    <div className="absolute left-[12px] size-[20px] top-[12px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.ped54800} id="Vector" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p3b27f100} id="Vector_2" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function Mue12() {
  return (
    <div className="absolute h-[24px] left-[44px] top-[10px] w-[59.875px]" data-name="mue">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[24px] left-0 not-italic text-[#717182] text-[16px] top-[-0.5px] tracking-[-0.3125px] whitespace-nowrap">Settings</p>
    </div>
  );
}

function Mue13() {
  return (
    <div className="absolute bg-[#fef3c6] border border-[#ffd230] border-solid h-[12px] left-[159.98px] rounded-[4px] top-[16px] w-[59.016px]" data-name="mue">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[8px] left-[4px] not-italic text-[#bb4d00] text-[8px] top-[1.5px] tracking-[0.4057px] uppercase whitespace-nowrap">Not Ready</p>
    </div>
  );
}

function Link7() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[10px] w-[231px]" data-name="Link">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Icon16 />
        <Mue12 />
        <Mue13 />
      </div>
    </div>
  );
}

function Container33() {
  return (
    <div className="absolute content-stretch flex flex-col h-[44px] items-start left-[12px] top-[368.5px] w-[231px]" data-name="Container">
      <Link7 />
    </div>
  );
}

function Icon17() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.p25397b80} id="Vector" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p2c4f400} id="Vector_2" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p2241fff0} id="Vector_3" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.pae3c380} id="Vector_4" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function Mue14() {
  return (
    <div className="h-[24px] relative shrink-0 w-[78.797px]" data-name="mue">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[24px] left-0 not-italic text-[#717182] text-[16px] top-[-0.5px] tracking-[-0.3125px] whitespace-nowrap">Customers</p>
      </div>
    </div>
  );
}

function Link8() {
  return (
    <div className="absolute content-stretch flex gap-[12px] h-[44px] items-center left-[12px] pl-[12px] rounded-[10px] top-[416.5px] w-[231px]" data-name="Link">
      <Icon17 />
      <Mue14 />
    </div>
  );
}

function Paragraph18() {
  return (
    <div className="absolute h-[15px] left-[12px] top-[476.5px] w-[231px]" data-name="Paragraph">
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[15px] left-[12px] not-italic text-[10px] text-[rgba(113,113,130,0.6)] top-[0.5px] tracking-[1.1172px] uppercase whitespace-nowrap">{`Master Data `}</p>
    </div>
  );
}

function Icon18() {
  return (
    <div className="absolute left-[12px] size-[20px] top-[12px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.p3713e00} id="Vector" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.pd2076c0} id="Vector_2" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d="M8.33333 7.5H6.66667" id="Vector_3" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d="M13.3333 10.8333H6.66667" id="Vector_4" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d="M13.3333 14.1667H6.66667" id="Vector_5" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function Text16() {
  return (
    <div className="absolute h-[24px] left-[44px] top-[10px] w-[73.344px]" data-name="Text">
      <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[24px] left-0 not-italic text-[#717182] text-[16px] top-[-0.5px] tracking-[-0.3125px] whitespace-nowrap">License</p>
    </div>
  );
}

function Text17() {
  return (
    <div className="absolute bg-[#fef3c6] border border-[#ffd230] border-solid h-[12px] left-[129.34px] rounded-[4px] top-[16px] w-[59.656px]" data-name="Text">
      <p className="-translate-x-1/2 absolute font-['Inter:Medium',sans-serif] font-medium leading-[8px] left-[29.5px] not-italic text-[#bb4d00] text-[8px] text-center top-[1.5px] tracking-[0.4057px] uppercase whitespace-nowrap">Not Ready</p>
    </div>
  );
}

function Icon19() {
  return (
    <div className="absolute left-[205px] size-[14px] top-[15px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Icon">
          <path d="M5.25 10.5L8.75 7L5.25 3.5" id="Vector" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
        </g>
      </svg>
    </div>
  );
}

function Button2() {
  return (
    <div className="absolute h-[44px] left-[12px] rounded-[10px] top-[499.5px] w-[231px]" data-name="Button">
      <Icon18 />
      <Text16 />
      <Text17 />
      <Icon19 />
    </div>
  );
}

function Icon20() {
  return (
    <div className="absolute left-[12px] size-[20px] top-[24px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.p1ecd6152} id="Vector" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p17796300} id="Vector_2" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function Text18() {
  return (
    <div className="absolute h-[48px] left-[44px] top-[10px] w-[73.344px]" data-name="Text">
      <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[24px] left-0 not-italic text-[#717182] text-[16px] top-[-0.5px] tracking-[-0.3125px] w-[43px]">Blood Type</p>
    </div>
  );
}

function Text19() {
  return (
    <div className="absolute bg-[#fef3c6] border border-[#ffd230] border-solid h-[12px] left-[129.34px] rounded-[4px] top-[28px] w-[59.656px]" data-name="Text">
      <p className="-translate-x-1/2 absolute font-['Inter:Medium',sans-serif] font-medium leading-[8px] left-[29.5px] not-italic text-[#bb4d00] text-[8px] text-center top-[1.5px] tracking-[0.4057px] uppercase whitespace-nowrap">Not Ready</p>
    </div>
  );
}

function Icon21() {
  return (
    <div className="absolute left-[205px] size-[14px] top-[27px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Icon">
          <path d="M5.25 10.5L8.75 7L5.25 3.5" id="Vector" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
        </g>
      </svg>
    </div>
  );
}

function Button3() {
  return (
    <div className="absolute h-[68px] left-[12px] rounded-[10px] top-[547.5px] w-[231px]" data-name="Button">
      <Icon20 />
      <Text18 />
      <Text19 />
      <Icon21 />
    </div>
  );
}

function Navigation() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-[255px]" data-name="Navigation">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <Container27 />
        <Container28 />
        <Container29 />
        <Container30 />
        <Container32 />
        <Container33 />
        <Link8 />
        <Paragraph18 />
        <Button2 />
        <Button3 />
      </div>
    </div>
  );
}

function Paragraph19() {
  return (
    <div className="h-[21px] overflow-clip relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[21px] left-0 not-italic text-[#0a0a0a] text-[14px] top-0 tracking-[-0.1504px] whitespace-nowrap">John Doe</p>
    </div>
  );
}

function Paragraph20() {
  return (
    <div className="h-[18px] overflow-clip relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[18px] left-0 not-italic text-[#717182] text-[12px] top-px whitespace-nowrap">john@example.com</p>
    </div>
  );
}

function Container36() {
  return (
    <div className="absolute content-stretch flex flex-col h-[39px] items-start left-[48px] top-0 w-[147px]" data-name="Container">
      <Paragraph19 />
      <Paragraph20 />
    </div>
  );
}

function Icon22() {
  return (
    <div className="h-[16px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-[12.5%_62.5%_12.5%_12.5%]" data-name="Vector">
        <div className="absolute inset-[-5.56%_-16.67%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.33333 13.3333">
            <path d={svgPaths.pfe4e500} id="Vector" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[29.17%_12.5%_29.17%_66.67%]" data-name="Vector">
        <div className="absolute inset-[-10%_-20%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.66667 8">
            <path d={svgPaths.p1e2f6dbe} id="Vector" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-1/2 left-[37.5%] right-[12.5%] top-1/2" data-name="Vector">
        <div className="absolute inset-[-0.67px_-8.33%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.33333 1.33333">
            <path d="M8.66667 0.666667H0.666667" id="Vector" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Button4() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[207px] size-[16px] top-[11.5px]" data-name="Button">
      <Icon22 />
    </div>
  );
}

function PrimitiveImg6() {
  return (
    <div className="flex-[1_0_0] h-[36px] min-h-px min-w-px relative" data-name="Primitive.img">
      <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPrimitiveImg} />
    </div>
  );
}

function PrimitiveSpan6() {
  return (
    <div className="absolute content-stretch flex items-start left-0 overflow-clip rounded-[16777200px] size-[36px] top-[1.5px]" data-name="Primitive.span">
      <PrimitiveImg6 />
    </div>
  );
}

function Container35() {
  return (
    <div className="h-[39px] relative shrink-0 w-full" data-name="Container">
      <Container36 />
      <Button4 />
      <PrimitiveSpan6 />
    </div>
  );
}

function Container34() {
  return (
    <div className="h-[72px] relative shrink-0 w-[255px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e5e5e5] border-solid border-t inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[17px] px-[16px] relative size-full">
        <Container35 />
      </div>
    </div>
  );
}

function Container24() {
  return (
    <div className="content-stretch flex flex-col h-[1118px] items-start relative shrink-0 w-full" data-name="Container">
      <Container25 />
      <Navigation />
      <Container34 />
    </div>
  );
}

function Sidebar() {
  return (
    <div className="absolute bg-[#fafafa] content-stretch flex flex-col h-[1118px] items-start left-0 pr-px top-0 w-[256px]" data-name="Sidebar">
      <div aria-hidden="true" className="absolute border-[#e5e5e5] border-r border-solid inset-0 pointer-events-none" />
      <Container24 />
    </div>
  );
}

export default function Portal() {
  return (
    <div className="bg-white relative size-full" data-name="Portal">
      <Container />
      <Sidebar />
    </div>
  );
}