import svgPaths from "./svg-2rjq39e6mg";
import imgPrimitiveImg from "figma:asset/a428376d9c7141fcc6a50336dc3c39057a7d4ecc.png";
import imgImageInnoTaxi from "figma:asset/8d8e8db1766303df703d501125f10b1d295cf64c.png";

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

function Icon2() {
  return (
    <div className="absolute left-0 size-[20px] top-[5px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.p25fc4100} id="Vector" stroke="var(--stroke-0, #E53935)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p3e012060} id="Vector_2" stroke="var(--stroke-0, #E53935)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function Heading1() {
  return (
    <div className="h-[30px] relative shrink-0 w-full" data-name="Heading 2">
      <Icon2 />
      <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[30px] left-[28px] not-italic text-[#0a0a0a] text-[20px] top-0 tracking-[-0.4492px] whitespace-nowrap">Driver License Types</p>
    </div>
  );
}

function Paragraph() {
  return (
    <div className="h-[19.5px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[19.5px] left-0 not-italic text-[#717182] text-[13px] top-px tracking-[-0.0762px] whitespace-nowrap">Manage and configure the types of driver licenses accepted on the platform</p>
    </div>
  );
}

function Container5() {
  return (
    <div className="h-[53.5px] relative shrink-0 w-[459.188px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start relative size-full">
        <Heading1 />
        <Paragraph />
      </div>
    </div>
  );
}

function Icon3() {
  return (
    <div className="absolute left-[10px] size-[16px] top-[8px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d="M3.33333 8H12.6667" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M8 3.33333V12.6667" id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Button1() {
  return (
    <div className="bg-[#e53935] h-[32px] relative rounded-[8px] shrink-0 w-[178.547px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Icon3 />
        <p className="-translate-x-1/2 absolute font-['Inter:Medium',sans-serif] font-medium leading-[20px] left-[101.5px] not-italic text-[14px] text-center text-white top-[6.5px] tracking-[-0.1504px] whitespace-nowrap">Create License Type</p>
      </div>
    </div>
  );
}

function Container4() {
  return (
    <div className="h-[53.5px] relative shrink-0 w-[1247px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between relative size-full">
        <Container5 />
        <Button1 />
      </div>
    </div>
  );
}

function Icon4() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p19416e00} id="Vector" stroke="var(--stroke-0, #155DFC)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p3e059a80} id="Vector_2" stroke="var(--stroke-0, #155DFC)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M6.66667 6H5.33333" id="Vector_3" stroke="var(--stroke-0, #155DFC)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M10.6667 8.66667H5.33333" id="Vector_4" stroke="var(--stroke-0, #155DFC)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M10.6667 11.3333H5.33333" id="Vector_5" stroke="var(--stroke-0, #155DFC)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Container9() {
  return (
    <div className="bg-[#dbeafe] relative rounded-[14px] shadow-[0px_0px_0px_0px_#dbeafe] shrink-0 size-[36px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon4 />
      </div>
    </div>
  );
}

function Paragraph1() {
  return (
    <div className="h-[18px] relative shrink-0 w-[68.039px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[18px] left-0 not-italic text-[#717182] text-[12px] top-px tracking-[0.3px] whitespace-nowrap">Total Types</p>
      </div>
    </div>
  );
}

function Container8() {
  return (
    <div className="absolute content-stretch flex gap-[10px] h-[36px] items-center left-[21px] top-[21px] w-[257.75px]" data-name="Container">
      <Container9 />
      <Paragraph1 />
    </div>
  );
}

function Paragraph2() {
  return (
    <div className="h-[48px] relative shrink-0 w-[37.344px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[48px] left-0 not-italic text-[#155dfc] text-[32px] top-0 tracking-[-0.3938px] whitespace-nowrap">50</p>
      </div>
    </div>
  );
}

function Container10() {
  return (
    <div className="absolute content-stretch flex h-[48px] items-end justify-between left-[21px] pr-[220.406px] top-[69px] w-[257.75px]" data-name="Container">
      <Paragraph2 />
    </div>
  );
}

function Container11() {
  return <div className="absolute bg-[#2b7fff] h-[3px] left-px opacity-80 top-px w-[297.75px]" data-name="Container" />;
}

function Container7() {
  return (
    <div className="bg-white col-1 justify-self-stretch relative rounded-[16px] row-1 self-stretch shrink-0" data-name="Container">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <Container8 />
        <Container10 />
        <Container11 />
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.06)] border-solid inset-0 pointer-events-none rounded-[16px]" />
    </div>
  );
}

function Icon5() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_19_850)" id="Icon">
          <path d={svgPaths.p39ee6532} id="Vector" stroke="var(--stroke-0, #009966)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p17134c00} id="Vector_2" stroke="var(--stroke-0, #009966)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
        <defs>
          <clipPath id="clip0_19_850">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container14() {
  return (
    <div className="bg-[#d0fae5] relative rounded-[14px] shadow-[0px_0px_0px_0px_#d0fae5] shrink-0 size-[36px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon5 />
      </div>
    </div>
  );
}

function Paragraph3() {
  return (
    <div className="h-[18px] relative shrink-0 w-[36.82px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[18px] left-0 not-italic text-[#717182] text-[12px] top-px tracking-[0.3px] whitespace-nowrap">Active</p>
      </div>
    </div>
  );
}

function Container13() {
  return (
    <div className="absolute content-stretch flex gap-[10px] h-[36px] items-center left-[21px] top-[21px] w-[257.75px]" data-name="Container">
      <Container14 />
      <Paragraph3 />
    </div>
  );
}

function Paragraph4() {
  return (
    <div className="absolute h-[48px] left-0 top-0 w-[37.078px]" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[48px] left-0 not-italic text-[#096] text-[32px] top-0 tracking-[-0.3938px] whitespace-nowrap">29</p>
    </div>
  );
}

function Text1() {
  return (
    <div className="absolute h-[16.5px] left-[233.54px] opacity-70 top-[25.5px] w-[24.211px]" data-name="Text">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[16.5px] left-0 not-italic text-[#096] text-[11px] top-[0.5px] tracking-[0.0645px] whitespace-nowrap">58%</p>
    </div>
  );
}

function Container15() {
  return (
    <div className="absolute h-[48px] left-[21px] top-[69px] w-[257.75px]" data-name="Container">
      <Paragraph4 />
      <Text1 />
    </div>
  );
}

function Container17() {
  return <div className="bg-[#00bc7d] h-[4px] opacity-70 rounded-[16777200px] shrink-0 w-full" data-name="Container" />;
}

function Container16() {
  return (
    <div className="absolute bg-[rgba(236,236,240,0.6)] content-stretch flex flex-col h-[4px] items-start left-[21px] overflow-clip pr-[108.258px] rounded-[16777200px] top-[129px] w-[257.75px]" data-name="Container">
      <Container17 />
    </div>
  );
}

function Container18() {
  return <div className="absolute bg-[#00bc7d] h-[3px] left-px opacity-80 top-px w-[297.75px]" data-name="Container" />;
}

function Container12() {
  return (
    <div className="bg-white col-2 justify-self-stretch relative rounded-[16px] row-1 self-stretch shrink-0" data-name="Container">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <Container13 />
        <Container15 />
        <Container16 />
        <Container18 />
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.06)] border-solid inset-0 pointer-events-none rounded-[16px]" />
    </div>
  );
}

function Icon6() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_19_861)" id="Icon">
          <path d={svgPaths.p39ee6532} id="Vector" stroke="var(--stroke-0, #E7000B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M10 6L6 10" id="Vector_2" stroke="var(--stroke-0, #E7000B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M6 6L10 10" id="Vector_3" stroke="var(--stroke-0, #E7000B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
        <defs>
          <clipPath id="clip0_19_861">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container21() {
  return (
    <div className="bg-[#ffe2e2] relative rounded-[14px] shadow-[0px_0px_0px_0px_#ffe2e2] shrink-0 size-[36px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon6 />
      </div>
    </div>
  );
}

function Paragraph5() {
  return (
    <div className="h-[18px] relative shrink-0 w-[46.516px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[18px] left-0 not-italic text-[#717182] text-[12px] top-px tracking-[0.3px] whitespace-nowrap">Inactive</p>
      </div>
    </div>
  );
}

function Container20() {
  return (
    <div className="absolute content-stretch flex gap-[10px] h-[36px] items-center left-[21px] top-[21px] w-[257.75px]" data-name="Container">
      <Container21 />
      <Paragraph5 />
    </div>
  );
}

function Paragraph6() {
  return (
    <div className="absolute h-[48px] left-0 top-0 w-[32.344px]" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[48px] left-0 not-italic text-[#e7000b] text-[32px] top-0 tracking-[-0.3938px] whitespace-nowrap">13</p>
    </div>
  );
}

function Text2() {
  return (
    <div className="absolute h-[16.5px] left-[233.73px] opacity-70 top-[25.5px] w-[24.023px]" data-name="Text">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[16.5px] left-0 not-italic text-[#e7000b] text-[11px] top-[0.5px] tracking-[0.0645px] whitespace-nowrap">26%</p>
    </div>
  );
}

function Container22() {
  return (
    <div className="absolute h-[48px] left-[21px] top-[69px] w-[257.75px]" data-name="Container">
      <Paragraph6 />
      <Text2 />
    </div>
  );
}

function Container24() {
  return <div className="bg-[#fb2c36] h-[4px] opacity-70 rounded-[16777200px] shrink-0 w-full" data-name="Container" />;
}

function Container23() {
  return (
    <div className="absolute bg-[rgba(236,236,240,0.6)] content-stretch flex flex-col h-[4px] items-start left-[21px] overflow-clip pr-[190.742px] rounded-[16777200px] top-[129px] w-[257.75px]" data-name="Container">
      <Container24 />
    </div>
  );
}

function Container25() {
  return <div className="absolute bg-[#fb2c36] h-[3px] left-px opacity-80 top-px w-[297.75px]" data-name="Container" />;
}

function Container19() {
  return (
    <div className="bg-white col-3 justify-self-stretch relative rounded-[16px] row-1 self-stretch shrink-0" data-name="Container">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <Container20 />
        <Container22 />
        <Container23 />
        <Container25 />
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.06)] border-solid inset-0 pointer-events-none rounded-[16px]" />
    </div>
  );
}

function Icon7() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_19_846)" id="Icon">
          <path d={svgPaths.p39ee6532} id="Vector" stroke="var(--stroke-0, #E17100)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M8 4V8L10.6667 9.33333" id="Vector_2" stroke="var(--stroke-0, #E17100)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
        <defs>
          <clipPath id="clip0_19_846">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container28() {
  return (
    <div className="bg-[#fef3c6] relative rounded-[14px] shadow-[0px_0px_0px_0px_#fef3c6] shrink-0 size-[36px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon7 />
      </div>
    </div>
  );
}

function Paragraph7() {
  return (
    <div className="h-[18px] relative shrink-0 w-[30.117px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[18px] left-0 not-italic text-[#717182] text-[12px] top-px tracking-[0.3px] whitespace-nowrap">Draft</p>
      </div>
    </div>
  );
}

function Container27() {
  return (
    <div className="absolute content-stretch flex gap-[10px] h-[36px] items-center left-[21px] top-[21px] w-[257.75px]" data-name="Container">
      <Container28 />
      <Paragraph7 />
    </div>
  );
}

function Paragraph8() {
  return (
    <div className="absolute h-[48px] left-0 top-0 w-[18.797px]" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[48px] left-0 not-italic text-[#e17100] text-[32px] top-0 tracking-[-0.3938px] whitespace-nowrap">8</p>
    </div>
  );
}

function Text3() {
  return (
    <div className="absolute h-[16.5px] left-[235.26px] opacity-70 top-[25.5px] w-[22.492px]" data-name="Text">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[16.5px] left-0 not-italic text-[#e17100] text-[11px] top-[0.5px] tracking-[0.0645px] whitespace-nowrap">16%</p>
    </div>
  );
}

function Container29() {
  return (
    <div className="absolute h-[48px] left-[21px] top-[69px] w-[257.75px]" data-name="Container">
      <Paragraph8 />
      <Text3 />
    </div>
  );
}

function Container31() {
  return <div className="bg-[#fe9a00] h-[4px] opacity-70 rounded-[16777200px] shrink-0 w-full" data-name="Container" />;
}

function Container30() {
  return (
    <div className="absolute bg-[rgba(236,236,240,0.6)] content-stretch flex flex-col h-[4px] items-start left-[21px] overflow-clip pr-[216.516px] rounded-[16777200px] top-[129px] w-[257.75px]" data-name="Container">
      <Container31 />
    </div>
  );
}

function Container32() {
  return <div className="absolute bg-[#fe9a00] h-[3px] left-px opacity-80 top-px w-[297.75px]" data-name="Container" />;
}

function Container26() {
  return (
    <div className="bg-white col-4 justify-self-stretch relative rounded-[16px] row-1 self-stretch shrink-0" data-name="Container">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <Container27 />
        <Container29 />
        <Container30 />
        <Container32 />
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.06)] border-solid inset-0 pointer-events-none rounded-[16px]" />
    </div>
  );
}

function Container6() {
  return (
    <div className="h-[154px] relative shrink-0 w-[1247px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid gap-x-[16px] gap-y-[16px] grid grid-cols-[repeat(4,minmax(0,1fr))] grid-rows-[repeat(1,minmax(0,1fr))] relative size-full">
        <Container7 />
        <Container12 />
        <Container19 />
        <Container26 />
      </div>
    </div>
  );
}

function Icon8() {
  return (
    <div className="absolute left-[12px] size-[16px] top-[9px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p36bb6c80} id="Vector" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function PrimitiveSpan1() {
  return (
    <div className="absolute content-stretch flex h-[20px] items-center left-[46.47px] overflow-clip top-[7px] w-[63.055px]" data-name="Primitive.span">
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[20px] not-italic relative shrink-0 text-[#0a0a0a] text-[14px] text-center tracking-[-0.1504px] whitespace-nowrap">All Status</p>
    </div>
  );
}

function Icon9() {
  return (
    <div className="absolute left-[119.99px] size-[16px] top-[9px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon" opacity="0.5">
          <path d="M4 6L8 10L12 6" id="Vector" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function PrimitiveButton() {
  return (
    <div className="absolute bg-white border border-[rgba(0,0,0,0)] border-solid h-[36px] left-[835.56px] rounded-[8px] top-0 w-[150px]" data-name="Primitive.button">
      <Icon8 />
      <PrimitiveSpan1 />
      <Icon9 />
    </div>
  );
}

function Icon10() {
  return (
    <div className="absolute left-[10px] size-[16px] top-[7px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p23ad1400} id="Vector" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p19411800} id="Vector_2" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M8 10V2" id="Vector_3" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Button2() {
  return (
    <div className="absolute bg-white border border-[rgba(0,0,0,0.1)] border-solid h-[32px] left-[997.56px] rounded-[8px] top-0 w-[89.344px]" data-name="Button">
      <Icon10 />
      <p className="-translate-x-1/2 absolute font-['Inter:Medium',sans-serif] font-medium leading-[20px] left-[56px] not-italic text-[#0a0a0a] text-[14px] text-center top-[5.5px] tracking-[-0.1504px] whitespace-nowrap">Export</p>
    </div>
  );
}

function Icon11() {
  return (
    <div className="absolute left-[10px] size-[16px] top-[7px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p19d57600} id="Vector" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M6 2V14" id="Vector_2" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M10 2V14" id="Vector_3" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Rn() {
  return (
    <div className="absolute bg-[#eceef2] h-[20px] left-[103.98px] rounded-[8px] top-[5px] w-[32.117px]" data-name="Rn">
      <div className="content-stretch flex items-center justify-center overflow-clip px-[7px] py-[3px] relative rounded-[inherit] size-full">
        <p className="font-['Inter:Medium',sans-serif] font-medium leading-[15.714px] not-italic relative shrink-0 text-[#030213] text-[11px] text-center tracking-[0.0645px] whitespace-nowrap">8/8</p>
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Button3() {
  return (
    <div className="absolute bg-white border border-[rgba(0,0,0,0.1)] border-solid h-[32px] left-[1098.91px] rounded-[8px] top-0 w-[148.094px]" data-name="Button">
      <Icon11 />
      <p className="-translate-x-1/2 absolute font-['Inter:Medium',sans-serif] font-medium leading-[20px] left-[63px] not-italic text-[#0a0a0a] text-[14px] text-center top-[5.5px] tracking-[-0.1504px] whitespace-nowrap">Columns</p>
      <Rn />
    </div>
  );
}

function Sn() {
  return (
    <div className="absolute bg-white h-[36px] left-0 rounded-[8px] top-0 w-[823.563px]" data-name="Sn">
      <div className="content-stretch flex items-center overflow-clip pl-[36px] pr-[12px] py-[4px] relative rounded-[inherit] size-full">
        <p className="font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[#717182] text-[14px] tracking-[-0.1504px] whitespace-nowrap">Search by label, purpose, ID, or description...</p>
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Icon12() {
  return (
    <div className="absolute left-[12px] size-[16px] top-[10px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p107a080} id="Vector" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M14 14L11.1333 11.1333" id="Vector_2" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Container34() {
  return (
    <div className="absolute h-[36px] left-0 top-0 w-[823.563px]" data-name="Container">
      <Sn />
      <Icon12 />
    </div>
  );
}

function Container33() {
  return (
    <div className="h-[36px] relative shrink-0 w-[1247px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <PrimitiveButton />
        <Button2 />
        <Button3 />
        <Container34 />
      </div>
    </div>
  );
}

function Icon13() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p19416e00} id="Vector" stroke="var(--stroke-0, #E53935)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p3e059a80} id="Vector_2" stroke="var(--stroke-0, #E53935)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M6.66667 6H5.33333" id="Vector_3" stroke="var(--stroke-0, #E53935)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M10.6667 8.66667H5.33333" id="Vector_4" stroke="var(--stroke-0, #E53935)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M10.6667 11.3333H5.33333" id="Vector_5" stroke="var(--stroke-0, #E53935)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Container37() {
  return (
    <div className="bg-[rgba(229,57,53,0.1)] relative rounded-[8px] shrink-0 size-[32px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon13 />
      </div>
    </div>
  );
}

function Paragraph9() {
  return (
    <div className="h-[18.57px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[18.571px] left-0 not-italic text-[#0a0a0a] text-[13px] top-[0.5px] tracking-[-0.0762px] whitespace-nowrap">Class G – Public Transport</p>
    </div>
  );
}

function Paragraph10() {
  return (
    <div className="h-[15.711px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[15.714px] left-0 not-italic text-[#717182] text-[11px] top-0 tracking-[0.0645px] whitespace-nowrap">LT-0007</p>
    </div>
  );
}

function Container38() {
  return (
    <div className="h-[34.281px] relative shrink-0 w-[160.008px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Paragraph9 />
        <Paragraph10 />
      </div>
    </div>
  );
}

function D6E() {
  return (
    <div className="absolute content-stretch flex gap-[8px] h-[34.281px] items-center left-[16px] top-[8.5px] w-[208.984px]" data-name="D6e">
      <Container37 />
      <Container38 />
    </div>
  );
}

function Br() {
  return (
    <div className="absolute h-[51.281px] left-0 top-0 w-[232.984px]" data-name="Br">
      <D6E />
    </div>
  );
}

function D6E1() {
  return (
    <div className="absolute h-[18.57px] left-[8px] overflow-clip top-[16.35px] w-[198.336px]" data-name="D6e">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[18.571px] left-0 not-italic text-[#0a0a0a] text-[13px] top-[0.5px] tracking-[-0.0762px] whitespace-nowrap">{`Construction & heavy equipment`}</p>
    </div>
  );
}

function Br1() {
  return (
    <div className="absolute h-[51.281px] left-[232.98px] top-0 w-[214.336px]" data-name="Br">
      <D6E1 />
    </div>
  );
}

function Br2() {
  return (
    <div className="absolute h-[51.281px] left-[447.32px] top-0 w-[135.742px]" data-name="Br">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[18.571px] left-[8px] not-italic text-[#0a0a0a] text-[13px] top-[17.14px] tracking-[-0.0762px] whitespace-nowrap">23+ years</p>
    </div>
  );
}

function D6E2() {
  return (
    <div className="absolute h-[17.141px] left-[8px] overflow-clip top-[17.07px] w-[260px]" data-name="D6e">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[17.143px] left-0 not-italic text-[#717182] text-[12px] top-[0.5px] whitespace-nowrap">Required for drivers operating public buses, minibuses, and mass transit vehicles. Passenger capacity endorsements are tiered.</p>
    </div>
  );
}

function Br3() {
  return (
    <div className="absolute h-[51.281px] left-[583.06px] top-0 w-[276px]" data-name="Br">
      <D6E2 />
    </div>
  );
}

function Icon14() {
  return (
    <div className="absolute left-[8px] size-[12px] top-[3.85px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g clipPath="url(#clip0_19_810)" id="Icon">
          <path d={svgPaths.p3e7757b0} id="Vector" stroke="var(--stroke-0, #C10007)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M7.5 4.5L4.5 7.5" id="Vector_2" stroke="var(--stroke-0, #C10007)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M4.5 4.5L7.5 7.5" id="Vector_3" stroke="var(--stroke-0, #C10007)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <defs>
          <clipPath id="clip0_19_810">
            <rect fill="white" height="12" width="12" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Rn1() {
  return (
    <div className="absolute bg-[#fef2f2] border border-[#ffc9c9] border-solid h-[21.711px] left-[8px] overflow-clip rounded-[8px] top-[14.71px] w-[85.336px]" data-name="Rn">
      <Icon14 />
      <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[15.714px] left-[24px] not-italic text-[#c10007] text-[11px] top-[2px] tracking-[0.0645px] whitespace-nowrap">INACTIVE</p>
    </div>
  );
}

function Br4() {
  return (
    <div className="absolute h-[51.281px] left-[859.06px] top-0 w-[101.336px]" data-name="Br">
      <Rn1 />
    </div>
  );
}

function Br5() {
  return (
    <div className="absolute h-[51.281px] left-[960.4px] top-0 w-[96.68px]" data-name="Br">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[17.143px] left-[8px] not-italic text-[#717182] text-[12px] top-[18.14px] whitespace-nowrap">Nov 26, 2025</p>
    </div>
  );
}

function Br6() {
  return (
    <div className="absolute h-[51.281px] left-[1057.08px] top-0 w-[100.203px]" data-name="Br">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[17.143px] left-[8px] not-italic text-[#717182] text-[12px] top-[18.14px] whitespace-nowrap">Jan 20, 2026</p>
    </div>
  );
}

function Br7() {
  return (
    <div className="absolute h-[51.281px] left-[1157.28px] top-0 w-[90.945px]" data-name="Br">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[17.143px] left-[8px] not-italic text-[12px] text-[rgba(113,113,130,0.5)] top-[18.14px] whitespace-nowrap">—</p>
    </div>
  );
}

function Icon15() {
  return (
    <div className="absolute left-[8px] size-[16px] top-[8px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p36e45a00} id="Vector" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p1a14b300} id="Vector_2" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p2295f880} id="Vector_3" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Button4() {
  return (
    <div className="absolute left-[21.7px] rounded-[8px] size-[32px] top-[9.64px]" data-name="Button">
      <Icon15 />
    </div>
  );
}

function Br8() {
  return (
    <div className="absolute h-[51.281px] left-[1248.23px] top-0 w-[69.703px]" data-name="Br">
      <Button4 />
    </div>
  );
}

function Wi() {
  return (
    <div className="absolute border-[rgba(0,0,0,0.1)] border-b border-solid h-[51.281px] left-0 top-0 w-[1317.93px]" data-name="wi">
      <Br />
      <Br1 />
      <Br2 />
      <Br3 />
      <Br4 />
      <Br5 />
      <Br6 />
      <Br7 />
      <Br8 />
    </div>
  );
}

function Icon16() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p19416e00} id="Vector" stroke="var(--stroke-0, #E53935)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p3e059a80} id="Vector_2" stroke="var(--stroke-0, #E53935)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M6.66667 6H5.33333" id="Vector_3" stroke="var(--stroke-0, #E53935)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M10.6667 8.66667H5.33333" id="Vector_4" stroke="var(--stroke-0, #E53935)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M10.6667 11.3333H5.33333" id="Vector_5" stroke="var(--stroke-0, #E53935)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Container39() {
  return (
    <div className="bg-[rgba(229,57,53,0.1)] relative rounded-[8px] shrink-0 size-[32px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon16 />
      </div>
    </div>
  );
}

function Paragraph11() {
  return (
    <div className="h-[18.57px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[18.571px] left-0 not-italic text-[#0a0a0a] text-[13px] top-[0.5px] tracking-[-0.0762px] whitespace-nowrap">Type 6 – Airport Transfer</p>
    </div>
  );
}

function Paragraph12() {
  return (
    <div className="h-[15.711px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[15.714px] left-0 not-italic text-[#717182] text-[11px] top-0 tracking-[0.0645px] whitespace-nowrap">LT-0032</p>
    </div>
  );
}

function Container40() {
  return (
    <div className="h-[34.281px] relative shrink-0 w-[151.484px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Paragraph11 />
        <Paragraph12 />
      </div>
    </div>
  );
}

function D6E3() {
  return (
    <div className="absolute content-stretch flex gap-[8px] h-[34.281px] items-center left-[16px] top-[8.5px] w-[208.984px]" data-name="D6e">
      <Container39 />
      <Container40 />
    </div>
  );
}

function Br9() {
  return (
    <div className="absolute h-[51.281px] left-0 top-0 w-[232.984px]" data-name="Br">
      <D6E3 />
    </div>
  );
}

function D6E4() {
  return (
    <div className="absolute h-[18.57px] left-[8px] overflow-clip top-[16.35px] w-[198.336px]" data-name="D6e">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[18.571px] left-0 not-italic text-[#0a0a0a] text-[13px] top-[0.5px] tracking-[-0.0762px] whitespace-nowrap">{`Government & diplomatic use`}</p>
    </div>
  );
}

function Br10() {
  return (
    <div className="absolute h-[51.281px] left-[232.98px] top-0 w-[214.336px]" data-name="Br">
      <D6E4 />
    </div>
  );
}

function Br11() {
  return (
    <div className="absolute h-[51.281px] left-[447.32px] top-0 w-[135.742px]" data-name="Br">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[18.571px] left-[8px] not-italic text-[#0a0a0a] text-[13px] top-[17.14px] tracking-[-0.0762px] whitespace-nowrap">18+ years</p>
    </div>
  );
}

function D6E5() {
  return (
    <div className="absolute h-[17.141px] left-[8px] overflow-clip top-[17.07px] w-[260px]" data-name="D6e">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[17.143px] left-0 not-italic text-[#717182] text-[12px] top-[0.5px] whitespace-nowrap">Dedicated airport transfer operations. Requires familiarity with airport protocols and flight tracking integration.</p>
    </div>
  );
}

function Br12() {
  return (
    <div className="absolute h-[51.281px] left-[583.06px] top-0 w-[276px]" data-name="Br">
      <D6E5 />
    </div>
  );
}

function Icon17() {
  return (
    <div className="absolute left-[8px] size-[12px] top-[3.85px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g clipPath="url(#clip0_19_810)" id="Icon">
          <path d={svgPaths.p3e7757b0} id="Vector" stroke="var(--stroke-0, #C10007)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M7.5 4.5L4.5 7.5" id="Vector_2" stroke="var(--stroke-0, #C10007)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M4.5 4.5L7.5 7.5" id="Vector_3" stroke="var(--stroke-0, #C10007)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <defs>
          <clipPath id="clip0_19_810">
            <rect fill="white" height="12" width="12" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Rn2() {
  return (
    <div className="absolute bg-[#fef2f2] border border-[#ffc9c9] border-solid h-[21.711px] left-[8px] overflow-clip rounded-[8px] top-[14.71px] w-[85.336px]" data-name="Rn">
      <Icon17 />
      <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[15.714px] left-[24px] not-italic text-[#c10007] text-[11px] top-[2px] tracking-[0.0645px] whitespace-nowrap">INACTIVE</p>
    </div>
  );
}

function Br13() {
  return (
    <div className="absolute h-[51.281px] left-[859.06px] top-0 w-[101.336px]" data-name="Br">
      <Rn2 />
    </div>
  );
}

function Br14() {
  return (
    <div className="absolute h-[51.281px] left-[960.4px] top-0 w-[96.68px]" data-name="Br">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[17.143px] left-[8px] not-italic text-[#717182] text-[12px] top-[18.14px] whitespace-nowrap">Oct 1, 2025</p>
    </div>
  );
}

function Br15() {
  return (
    <div className="absolute h-[51.281px] left-[1057.08px] top-0 w-[100.203px]" data-name="Br">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[17.143px] left-[8px] not-italic text-[#717182] text-[12px] top-[18.14px] whitespace-nowrap">Nov 28, 2025</p>
    </div>
  );
}

function Br16() {
  return (
    <div className="absolute h-[51.281px] left-[1157.28px] top-0 w-[90.945px]" data-name="Br">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[17.143px] left-[8px] not-italic text-[#fb2c36] text-[12px] top-[18.14px] whitespace-nowrap">Dec 14, 2025</p>
    </div>
  );
}

function Icon18() {
  return (
    <div className="absolute left-[8px] size-[16px] top-[8px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p36e45a00} id="Vector" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p1a14b300} id="Vector_2" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p2295f880} id="Vector_3" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Button5() {
  return (
    <div className="absolute left-[21.7px] rounded-[8px] size-[32px] top-[9.64px]" data-name="Button">
      <Icon18 />
    </div>
  );
}

function Br17() {
  return (
    <div className="absolute h-[51.281px] left-[1248.23px] top-0 w-[69.703px]" data-name="Br">
      <Button5 />
    </div>
  );
}

function Wi1() {
  return (
    <div className="absolute border-[rgba(0,0,0,0.1)] border-b border-solid h-[51.281px] left-0 top-[51.28px] w-[1317.93px]" data-name="wi">
      <Br9 />
      <Br10 />
      <Br11 />
      <Br12 />
      <Br13 />
      <Br14 />
      <Br15 />
      <Br16 />
      <Br17 />
    </div>
  );
}

function Icon19() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p19416e00} id="Vector" stroke="var(--stroke-0, #E53935)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p3e059a80} id="Vector_2" stroke="var(--stroke-0, #E53935)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M6.66667 6H5.33333" id="Vector_3" stroke="var(--stroke-0, #E53935)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M10.6667 8.66667H5.33333" id="Vector_4" stroke="var(--stroke-0, #E53935)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M10.6667 11.3333H5.33333" id="Vector_5" stroke="var(--stroke-0, #E53935)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Container41() {
  return (
    <div className="bg-[rgba(229,57,53,0.1)] relative rounded-[8px] shrink-0 size-[32px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon19 />
      </div>
    </div>
  );
}

function Paragraph13() {
  return (
    <div className="h-[18.57px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[18.571px] left-0 not-italic text-[#0a0a0a] text-[13px] top-[0.5px] tracking-[-0.0762px] whitespace-nowrap">Class C – Light Vehicle</p>
    </div>
  );
}

function Paragraph14() {
  return (
    <div className="h-[15.711px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[15.714px] left-0 not-italic text-[#717182] text-[11px] top-0 tracking-[0.0645px] whitespace-nowrap">LT-0003</p>
    </div>
  );
}

function Container42() {
  return (
    <div className="h-[34.281px] relative shrink-0 w-[138.305px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Paragraph13 />
        <Paragraph14 />
      </div>
    </div>
  );
}

function D6E6() {
  return (
    <div className="absolute content-stretch flex gap-[8px] h-[34.281px] items-center left-[16px] top-[8.5px] w-[208.984px]" data-name="D6e">
      <Container41 />
      <Container42 />
    </div>
  );
}

function Br18() {
  return (
    <div className="absolute h-[51.281px] left-0 top-0 w-[232.984px]" data-name="Br">
      <D6E6 />
    </div>
  );
}

function D6E7() {
  return (
    <div className="absolute h-[18.57px] left-[8px] overflow-clip top-[16.35px] w-[198.336px]" data-name="D6e">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[18.571px] left-0 not-italic text-[#0a0a0a] text-[13px] top-[0.5px] tracking-[-0.0762px] whitespace-nowrap">Commercial goods delivery</p>
    </div>
  );
}

function Br19() {
  return (
    <div className="absolute h-[51.281px] left-[232.98px] top-0 w-[214.336px]" data-name="Br">
      <D6E7 />
    </div>
  );
}

function Br20() {
  return (
    <div className="absolute h-[51.281px] left-[447.32px] top-0 w-[135.742px]" data-name="Br">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[18.571px] left-[8px] not-italic text-[#0a0a0a] text-[13px] top-[17.14px] tracking-[-0.0762px] whitespace-nowrap">18+ years</p>
    </div>
  );
}

function D6E8() {
  return (
    <div className="absolute h-[17.141px] left-[8px] overflow-clip top-[17.07px] w-[260px]" data-name="D6e">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[17.143px] left-0 not-italic text-[#717182] text-[12px] top-[0.5px] whitespace-nowrap">Standard license for operating light passenger vehicles up to 3,500 kg. Most common license type for ride-hailing drivers on the InnoTaxi platform.</p>
    </div>
  );
}

function Br21() {
  return (
    <div className="absolute h-[51.281px] left-[583.06px] top-0 w-[276px]" data-name="Br">
      <D6E8 />
    </div>
  );
}

function Icon20() {
  return (
    <div className="absolute left-[8px] size-[12px] top-[3.85px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g clipPath="url(#clip0_19_792)" id="Icon">
          <path d={svgPaths.p3e7757b0} id="Vector" stroke="var(--stroke-0, #007A55)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M4.5 6L5.5 7L7.5 5" id="Vector_2" stroke="var(--stroke-0, #007A55)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <defs>
          <clipPath id="clip0_19_792">
            <rect fill="white" height="12" width="12" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Rn3() {
  return (
    <div className="absolute bg-[#ecfdf5] border border-[#a4f4cf] border-solid h-[21.711px] left-[8px] overflow-clip rounded-[8px] top-[14.71px] w-[73.813px]" data-name="Rn">
      <Icon20 />
      <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[15.714px] left-[24px] not-italic text-[#007a55] text-[11px] top-[2px] tracking-[0.0645px] whitespace-nowrap">ACTIVE</p>
    </div>
  );
}

function Br22() {
  return (
    <div className="absolute h-[51.281px] left-[859.06px] top-0 w-[101.336px]" data-name="Br">
      <Rn3 />
    </div>
  );
}

function Br23() {
  return (
    <div className="absolute h-[51.281px] left-[960.4px] top-0 w-[96.68px]" data-name="Br">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[17.143px] left-[8px] not-italic text-[#717182] text-[12px] top-[18.14px] whitespace-nowrap">Sep 22, 2025</p>
    </div>
  );
}

function Br24() {
  return (
    <div className="absolute h-[51.281px] left-[1057.08px] top-0 w-[100.203px]" data-name="Br">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[17.143px] left-[8px] not-italic text-[#717182] text-[12px] top-[18.14px] whitespace-nowrap">Oct 20, 2025</p>
    </div>
  );
}

function Br25() {
  return (
    <div className="absolute h-[51.281px] left-[1157.28px] top-0 w-[90.945px]" data-name="Br">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[17.143px] left-[8px] not-italic text-[12px] text-[rgba(113,113,130,0.5)] top-[18.14px] whitespace-nowrap">—</p>
    </div>
  );
}

function Icon21() {
  return (
    <div className="absolute left-[8px] size-[16px] top-[8px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p36e45a00} id="Vector" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p1a14b300} id="Vector_2" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p2295f880} id="Vector_3" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Button6() {
  return (
    <div className="absolute left-[21.7px] rounded-[8px] size-[32px] top-[9.64px]" data-name="Button">
      <Icon21 />
    </div>
  );
}

function Br26() {
  return (
    <div className="absolute h-[51.281px] left-[1248.23px] top-0 w-[69.703px]" data-name="Br">
      <Button6 />
    </div>
  );
}

function Wi2() {
  return (
    <div className="absolute border-[rgba(0,0,0,0.1)] border-b border-solid h-[51.281px] left-0 top-[102.56px] w-[1317.93px]" data-name="wi">
      <Br18 />
      <Br19 />
      <Br20 />
      <Br21 />
      <Br22 />
      <Br23 />
      <Br24 />
      <Br25 />
      <Br26 />
    </div>
  );
}

function Icon22() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p19416e00} id="Vector" stroke="var(--stroke-0, #E53935)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p3e059a80} id="Vector_2" stroke="var(--stroke-0, #E53935)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M6.66667 6H5.33333" id="Vector_3" stroke="var(--stroke-0, #E53935)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M10.6667 8.66667H5.33333" id="Vector_4" stroke="var(--stroke-0, #E53935)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M10.6667 11.3333H5.33333" id="Vector_5" stroke="var(--stroke-0, #E53935)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Container43() {
  return (
    <div className="bg-[rgba(229,57,53,0.1)] relative rounded-[8px] shrink-0 size-[32px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon22 />
      </div>
    </div>
  );
}

function Paragraph15() {
  return (
    <div className="h-[18.57px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[18.571px] left-0 not-italic text-[#0a0a0a] text-[13px] top-[0.5px] tracking-[-0.0762px] whitespace-nowrap">Type 8 – Long Distance</p>
    </div>
  );
}

function Paragraph16() {
  return (
    <div className="h-[15.711px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[15.714px] left-0 not-italic text-[#717182] text-[11px] top-0 tracking-[0.0645px] whitespace-nowrap">LT-0034</p>
    </div>
  );
}

function Container44() {
  return (
    <div className="h-[34.281px] relative shrink-0 w-[142.508px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Paragraph15 />
        <Paragraph16 />
      </div>
    </div>
  );
}

function D6E9() {
  return (
    <div className="absolute content-stretch flex gap-[8px] h-[34.281px] items-center left-[16px] top-[8.5px] w-[208.984px]" data-name="D6e">
      <Container43 />
      <Container44 />
    </div>
  );
}

function Br27() {
  return (
    <div className="absolute h-[51.281px] left-0 top-0 w-[232.984px]" data-name="Br">
      <D6E9 />
    </div>
  );
}

function D6E10() {
  return (
    <div className="absolute h-[18.57px] left-[8px] overflow-clip top-[16.35px] w-[198.336px]" data-name="D6e">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[18.571px] left-0 not-italic text-[#0a0a0a] text-[13px] top-[0.5px] tracking-[-0.0762px] whitespace-nowrap">Public passenger transport</p>
    </div>
  );
}

function Br28() {
  return (
    <div className="absolute h-[51.281px] left-[232.98px] top-0 w-[214.336px]" data-name="Br">
      <D6E10 />
    </div>
  );
}

function Br29() {
  return (
    <div className="absolute h-[51.281px] left-[447.32px] top-0 w-[135.742px]" data-name="Br">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[18.571px] left-[8px] not-italic text-[#0a0a0a] text-[13px] top-[17.14px] tracking-[-0.0762px] whitespace-nowrap">25+ years</p>
    </div>
  );
}

function D6E11() {
  return (
    <div className="absolute h-[17.141px] left-[8px] overflow-clip top-[17.07px] w-[260px]" data-name="D6e">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[17.143px] left-0 not-italic text-[#717182] text-[12px] top-[0.5px] whitespace-nowrap">Long-distance inter-city transport. Mandatory rest stops and fatigue management compliance.</p>
    </div>
  );
}

function Br30() {
  return (
    <div className="absolute h-[51.281px] left-[583.06px] top-0 w-[276px]" data-name="Br">
      <D6E11 />
    </div>
  );
}

function Icon23() {
  return (
    <div className="absolute left-[8px] size-[12px] top-[3.85px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g clipPath="url(#clip0_19_810)" id="Icon">
          <path d={svgPaths.p3e7757b0} id="Vector" stroke="var(--stroke-0, #C10007)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M7.5 4.5L4.5 7.5" id="Vector_2" stroke="var(--stroke-0, #C10007)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M4.5 4.5L7.5 7.5" id="Vector_3" stroke="var(--stroke-0, #C10007)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <defs>
          <clipPath id="clip0_19_810">
            <rect fill="white" height="12" width="12" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Rn4() {
  return (
    <div className="absolute bg-[#fef2f2] border border-[#ffc9c9] border-solid h-[21.711px] left-[8px] overflow-clip rounded-[8px] top-[14.71px] w-[85.336px]" data-name="Rn">
      <Icon23 />
      <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[15.714px] left-[24px] not-italic text-[#c10007] text-[11px] top-[2px] tracking-[0.0645px] whitespace-nowrap">INACTIVE</p>
    </div>
  );
}

function Br31() {
  return (
    <div className="absolute h-[51.281px] left-[859.06px] top-0 w-[101.336px]" data-name="Br">
      <Rn4 />
    </div>
  );
}

function Br32() {
  return (
    <div className="absolute h-[51.281px] left-[960.4px] top-0 w-[96.68px]" data-name="Br">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[17.143px] left-[8px] not-italic text-[#717182] text-[12px] top-[18.14px] whitespace-nowrap">Sep 16, 2025</p>
    </div>
  );
}

function Br33() {
  return (
    <div className="absolute h-[51.281px] left-[1057.08px] top-0 w-[100.203px]" data-name="Br">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[17.143px] left-[8px] not-italic text-[#717182] text-[12px] top-[18.14px] whitespace-nowrap">Sep 24, 2025</p>
    </div>
  );
}

function Br34() {
  return (
    <div className="absolute h-[51.281px] left-[1157.28px] top-0 w-[90.945px]" data-name="Br">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[17.143px] left-[8px] not-italic text-[12px] text-[rgba(113,113,130,0.5)] top-[18.14px] whitespace-nowrap">—</p>
    </div>
  );
}

function Icon24() {
  return (
    <div className="absolute left-[8px] size-[16px] top-[8px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p36e45a00} id="Vector" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p1a14b300} id="Vector_2" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p2295f880} id="Vector_3" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Button7() {
  return (
    <div className="absolute left-[21.7px] rounded-[8px] size-[32px] top-[9.64px]" data-name="Button">
      <Icon24 />
    </div>
  );
}

function Br35() {
  return (
    <div className="absolute h-[51.281px] left-[1248.23px] top-0 w-[69.703px]" data-name="Br">
      <Button7 />
    </div>
  );
}

function Wi3() {
  return (
    <div className="absolute border-[rgba(0,0,0,0.1)] border-b border-solid h-[51.281px] left-0 top-[153.84px] w-[1317.93px]" data-name="wi">
      <Br27 />
      <Br28 />
      <Br29 />
      <Br30 />
      <Br31 />
      <Br32 />
      <Br33 />
      <Br34 />
      <Br35 />
    </div>
  );
}

function Icon25() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p19416e00} id="Vector" stroke="var(--stroke-0, #E53935)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p3e059a80} id="Vector_2" stroke="var(--stroke-0, #E53935)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M6.66667 6H5.33333" id="Vector_3" stroke="var(--stroke-0, #E53935)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M10.6667 8.66667H5.33333" id="Vector_4" stroke="var(--stroke-0, #E53935)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M10.6667 11.3333H5.33333" id="Vector_5" stroke="var(--stroke-0, #E53935)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Container45() {
  return (
    <div className="bg-[rgba(229,57,53,0.1)] relative rounded-[8px] shrink-0 size-[32px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon25 />
      </div>
    </div>
  );
}

function Paragraph17() {
  return (
    <div className="h-[18.57px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[18.571px] left-0 not-italic text-[#0a0a0a] text-[13px] top-[0.5px] tracking-[-0.0762px] whitespace-nowrap">Type 21 – Electric Vehicle</p>
    </div>
  );
}

function Paragraph18() {
  return (
    <div className="h-[15.711px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[15.714px] left-0 not-italic text-[#717182] text-[11px] top-0 tracking-[0.0645px] whitespace-nowrap">LT-0047</p>
    </div>
  );
}

function Container46() {
  return (
    <div className="h-[34.281px] relative shrink-0 w-[154.367px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Paragraph17 />
        <Paragraph18 />
      </div>
    </div>
  );
}

function D6E12() {
  return (
    <div className="absolute content-stretch flex gap-[8px] h-[34.281px] items-center left-[16px] top-[8.5px] w-[208.984px]" data-name="D6e">
      <Container45 />
      <Container46 />
    </div>
  );
}

function Br36() {
  return (
    <div className="absolute h-[51.281px] left-0 top-0 w-[232.984px]" data-name="Br">
      <D6E12 />
    </div>
  );
}

function D6E13() {
  return (
    <div className="absolute h-[18.57px] left-[8px] overflow-clip top-[16.35px] w-[198.336px]" data-name="D6e">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[18.571px] left-0 not-italic text-[#0a0a0a] text-[13px] top-[0.5px] tracking-[-0.0762px] whitespace-nowrap">Medical patient transport</p>
    </div>
  );
}

function Br37() {
  return (
    <div className="absolute h-[51.281px] left-[232.98px] top-0 w-[214.336px]" data-name="Br">
      <D6E13 />
    </div>
  );
}

function Br38() {
  return (
    <div className="absolute h-[51.281px] left-[447.32px] top-0 w-[135.742px]" data-name="Br">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[18.571px] left-[8px] not-italic text-[#0a0a0a] text-[13px] top-[17.14px] tracking-[-0.0762px] whitespace-nowrap">20+ years</p>
    </div>
  );
}

function D6E14() {
  return (
    <div className="absolute h-[17.141px] left-[8px] overflow-clip top-[17.07px] w-[260px]" data-name="D6e">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[17.143px] left-0 not-italic text-[#717182] text-[12px] top-[0.5px] whitespace-nowrap">Electric vehicle specific license. Covers regenerative braking systems and high-voltage safety awareness.</p>
    </div>
  );
}

function Br39() {
  return (
    <div className="absolute h-[51.281px] left-[583.06px] top-0 w-[276px]" data-name="Br">
      <D6E14 />
    </div>
  );
}

function Icon26() {
  return (
    <div className="absolute left-[8px] size-[12px] top-[3.85px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g clipPath="url(#clip0_19_792)" id="Icon">
          <path d={svgPaths.p3e7757b0} id="Vector" stroke="var(--stroke-0, #007A55)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M4.5 6L5.5 7L7.5 5" id="Vector_2" stroke="var(--stroke-0, #007A55)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <defs>
          <clipPath id="clip0_19_792">
            <rect fill="white" height="12" width="12" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Rn5() {
  return (
    <div className="absolute bg-[#ecfdf5] border border-[#a4f4cf] border-solid h-[21.711px] left-[8px] overflow-clip rounded-[8px] top-[14.71px] w-[73.813px]" data-name="Rn">
      <Icon26 />
      <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[15.714px] left-[24px] not-italic text-[#007a55] text-[11px] top-[2px] tracking-[0.0645px] whitespace-nowrap">ACTIVE</p>
    </div>
  );
}

function Br40() {
  return (
    <div className="absolute h-[51.281px] left-[859.06px] top-0 w-[101.336px]" data-name="Br">
      <Rn5 />
    </div>
  );
}

function Br41() {
  return (
    <div className="absolute h-[51.281px] left-[960.4px] top-0 w-[96.68px]" data-name="Br">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[17.143px] left-[8px] not-italic text-[#717182] text-[12px] top-[18.14px] whitespace-nowrap">Sep 12, 2025</p>
    </div>
  );
}

function Br42() {
  return (
    <div className="absolute h-[51.281px] left-[1057.08px] top-0 w-[100.203px]" data-name="Br">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[17.143px] left-[8px] not-italic text-[#717182] text-[12px] top-[18.14px] whitespace-nowrap">Sep 14, 2025</p>
    </div>
  );
}

function Br43() {
  return (
    <div className="absolute h-[51.281px] left-[1157.28px] top-0 w-[90.945px]" data-name="Br">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[17.143px] left-[8px] not-italic text-[12px] text-[rgba(113,113,130,0.5)] top-[18.14px] whitespace-nowrap">—</p>
    </div>
  );
}

function Icon27() {
  return (
    <div className="absolute left-[8px] size-[16px] top-[8px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p36e45a00} id="Vector" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p1a14b300} id="Vector_2" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p2295f880} id="Vector_3" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Button8() {
  return (
    <div className="absolute left-[21.7px] rounded-[8px] size-[32px] top-[9.64px]" data-name="Button">
      <Icon27 />
    </div>
  );
}

function Br44() {
  return (
    <div className="absolute h-[51.281px] left-[1248.23px] top-0 w-[69.703px]" data-name="Br">
      <Button8 />
    </div>
  );
}

function Wi4() {
  return (
    <div className="absolute border-[rgba(0,0,0,0.1)] border-b border-solid h-[51.281px] left-0 top-[205.13px] w-[1317.93px]" data-name="wi">
      <Br36 />
      <Br37 />
      <Br38 />
      <Br39 />
      <Br40 />
      <Br41 />
      <Br42 />
      <Br43 />
      <Br44 />
    </div>
  );
}

function Icon28() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p19416e00} id="Vector" stroke="var(--stroke-0, #E53935)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p3e059a80} id="Vector_2" stroke="var(--stroke-0, #E53935)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M6.66667 6H5.33333" id="Vector_3" stroke="var(--stroke-0, #E53935)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M10.6667 8.66667H5.33333" id="Vector_4" stroke="var(--stroke-0, #E53935)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M10.6667 11.3333H5.33333" id="Vector_5" stroke="var(--stroke-0, #E53935)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Container47() {
  return (
    <div className="bg-[rgba(229,57,53,0.1)] relative rounded-[8px] shrink-0 size-[32px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon28 />
      </div>
    </div>
  );
}

function Paragraph19() {
  return (
    <div className="h-[18.57px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[18.571px] left-0 not-italic text-[#0a0a0a] text-[13px] top-[0.5px] tracking-[-0.0762px] whitespace-nowrap">Type 18 – Tanker Vehicle</p>
    </div>
  );
}

function Paragraph20() {
  return (
    <div className="h-[15.711px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[15.714px] left-0 not-italic text-[#717182] text-[11px] top-0 tracking-[0.0645px] whitespace-nowrap">LT-0044</p>
    </div>
  );
}

function Container48() {
  return (
    <div className="h-[34.281px] relative shrink-0 w-[149.742px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Paragraph19 />
        <Paragraph20 />
      </div>
    </div>
  );
}

function D6E15() {
  return (
    <div className="absolute content-stretch flex gap-[8px] h-[34.281px] items-center left-[16px] top-[8.5px] w-[208.984px]" data-name="D6e">
      <Container47 />
      <Container48 />
    </div>
  );
}

function Br45() {
  return (
    <div className="absolute h-[51.281px] left-0 top-0 w-[232.984px]" data-name="Br">
      <D6E15 />
    </div>
  );
}

function D6E16() {
  return (
    <div className="absolute h-[18.57px] left-[8px] overflow-clip top-[16.35px] w-[198.336px]" data-name="D6e">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[18.571px] left-0 not-italic text-[#0a0a0a] text-[13px] top-[0.5px] tracking-[-0.0762px] whitespace-nowrap">Ride-hailing (InnoTaxi Premium)</p>
    </div>
  );
}

function Br46() {
  return (
    <div className="absolute h-[51.281px] left-[232.98px] top-0 w-[214.336px]" data-name="Br">
      <D6E16 />
    </div>
  );
}

function Br47() {
  return (
    <div className="absolute h-[51.281px] left-[447.32px] top-0 w-[135.742px]" data-name="Br">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[18.571px] left-[8px] not-italic text-[#0a0a0a] text-[13px] top-[17.14px] tracking-[-0.0762px] whitespace-nowrap">20+ years</p>
    </div>
  );
}

function D6E17() {
  return (
    <div className="absolute h-[17.141px] left-[8px] overflow-clip top-[17.07px] w-[260px]" data-name="D6e">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[17.143px] left-0 not-italic text-[#717182] text-[12px] top-[0.5px] whitespace-nowrap">Tanker vehicle operations for liquid transport. Hazmat endorsement may be required depending on cargo type.</p>
    </div>
  );
}

function Br48() {
  return (
    <div className="absolute h-[51.281px] left-[583.06px] top-0 w-[276px]" data-name="Br">
      <D6E17 />
    </div>
  );
}

function Icon29() {
  return (
    <div className="absolute left-[8px] size-[12px] top-[3.85px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g clipPath="url(#clip0_19_779)" id="Icon">
          <path d={svgPaths.p3e7757b0} id="Vector" stroke="var(--stroke-0, #BB4D00)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M6 3V6L8 7" id="Vector_2" stroke="var(--stroke-0, #BB4D00)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <defs>
          <clipPath id="clip0_19_779">
            <rect fill="white" height="12" width="12" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Rn6() {
  return (
    <div className="absolute bg-[#fffbeb] border border-[#fee685] border-solid h-[21.711px] left-[8px] overflow-clip rounded-[8px] top-[14.71px] w-[70.813px]" data-name="Rn">
      <Icon29 />
      <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[15.714px] left-[24px] not-italic text-[#bb4d00] text-[11px] top-[2px] tracking-[0.0645px] whitespace-nowrap">DRAFT</p>
    </div>
  );
}

function Br49() {
  return (
    <div className="absolute h-[51.281px] left-[859.06px] top-0 w-[101.336px]" data-name="Br">
      <Rn6 />
    </div>
  );
}

function Br50() {
  return (
    <div className="absolute h-[51.281px] left-[960.4px] top-0 w-[96.68px]" data-name="Br">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[17.143px] left-[8px] not-italic text-[#717182] text-[12px] top-[18.14px] whitespace-nowrap">Aug 15, 2025</p>
    </div>
  );
}

function Br51() {
  return (
    <div className="absolute h-[51.281px] left-[1057.08px] top-0 w-[100.203px]" data-name="Br">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[17.143px] left-[8px] not-italic text-[#717182] text-[12px] top-[18.14px] whitespace-nowrap">Oct 5, 2025</p>
    </div>
  );
}

function Br52() {
  return (
    <div className="absolute h-[51.281px] left-[1157.28px] top-0 w-[90.945px]" data-name="Br">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[17.143px] left-[8px] not-italic text-[12px] text-[rgba(113,113,130,0.5)] top-[18.14px] whitespace-nowrap">—</p>
    </div>
  );
}

function Icon30() {
  return (
    <div className="absolute left-[8px] size-[16px] top-[8px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p36e45a00} id="Vector" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p1a14b300} id="Vector_2" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p2295f880} id="Vector_3" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Button9() {
  return (
    <div className="absolute left-[21.7px] rounded-[8px] size-[32px] top-[9.64px]" data-name="Button">
      <Icon30 />
    </div>
  );
}

function Br53() {
  return (
    <div className="absolute h-[51.281px] left-[1248.23px] top-0 w-[69.703px]" data-name="Br">
      <Button9 />
    </div>
  );
}

function Wi5() {
  return (
    <div className="absolute border-[rgba(0,0,0,0.1)] border-b border-solid h-[51.281px] left-0 top-[256.41px] w-[1317.93px]" data-name="wi">
      <Br45 />
      <Br46 />
      <Br47 />
      <Br48 />
      <Br49 />
      <Br50 />
      <Br51 />
      <Br52 />
      <Br53 />
    </div>
  );
}

function Icon31() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p19416e00} id="Vector" stroke="var(--stroke-0, #E53935)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p3e059a80} id="Vector_2" stroke="var(--stroke-0, #E53935)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M6.66667 6H5.33333" id="Vector_3" stroke="var(--stroke-0, #E53935)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M10.6667 8.66667H5.33333" id="Vector_4" stroke="var(--stroke-0, #E53935)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M10.6667 11.3333H5.33333" id="Vector_5" stroke="var(--stroke-0, #E53935)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Container49() {
  return (
    <div className="bg-[rgba(229,57,53,0.1)] relative rounded-[8px] shrink-0 size-[32px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon31 />
      </div>
    </div>
  );
}

function Paragraph21() {
  return (
    <div className="h-[18.57px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[18.571px] left-0 not-italic text-[#0a0a0a] text-[13px] top-[0.5px] tracking-[-0.0762px] whitespace-nowrap">Class S – Special Purpose</p>
    </div>
  );
}

function Paragraph22() {
  return (
    <div className="h-[15.711px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[15.714px] left-0 not-italic text-[#717182] text-[11px] top-0 tracking-[0.0645px] whitespace-nowrap">LT-0019</p>
    </div>
  );
}

function Container50() {
  return (
    <div className="h-[34.281px] relative shrink-0 w-[157.203px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Paragraph21 />
        <Paragraph22 />
      </div>
    </div>
  );
}

function D6E18() {
  return (
    <div className="absolute content-stretch flex gap-[8px] h-[34.281px] items-center left-[16px] top-[8.5px] w-[208.984px]" data-name="D6e">
      <Container49 />
      <Container50 />
    </div>
  );
}

function Br54() {
  return (
    <div className="absolute h-[51.281px] left-0 top-0 w-[232.984px]" data-name="Br">
      <D6E18 />
    </div>
  );
}

function D6E19() {
  return (
    <div className="absolute h-[18.57px] left-[8px] overflow-clip top-[16.35px] w-[198.336px]" data-name="D6e">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[18.571px] left-0 not-italic text-[#0a0a0a] text-[13px] top-[0.5px] tracking-[-0.0762px] whitespace-nowrap">{`School & educational transport`}</p>
    </div>
  );
}

function Br55() {
  return (
    <div className="absolute h-[51.281px] left-[232.98px] top-0 w-[214.336px]" data-name="Br">
      <D6E19 />
    </div>
  );
}

function Br56() {
  return (
    <div className="absolute h-[51.281px] left-[447.32px] top-0 w-[135.742px]" data-name="Br">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[18.571px] left-[8px] not-italic text-[#0a0a0a] text-[13px] top-[17.14px] tracking-[-0.0762px] whitespace-nowrap">19+ years</p>
    </div>
  );
}

function D6E20() {
  return (
    <div className="absolute h-[17.141px] left-[8px] overflow-clip top-[17.07px] w-[260px]" data-name="D6e">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[17.143px] left-0 not-italic text-[#717182] text-[12px] top-[0.5px] whitespace-nowrap">Catch-all license for special purpose vehicles not covered by standard categories. Issued on a case-by-case basis with specific conditions.</p>
    </div>
  );
}

function Br57() {
  return (
    <div className="absolute h-[51.281px] left-[583.06px] top-0 w-[276px]" data-name="Br">
      <D6E20 />
    </div>
  );
}

function Icon32() {
  return (
    <div className="absolute left-[8px] size-[12px] top-[3.85px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g clipPath="url(#clip0_19_792)" id="Icon">
          <path d={svgPaths.p3e7757b0} id="Vector" stroke="var(--stroke-0, #007A55)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M4.5 6L5.5 7L7.5 5" id="Vector_2" stroke="var(--stroke-0, #007A55)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <defs>
          <clipPath id="clip0_19_792">
            <rect fill="white" height="12" width="12" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Rn7() {
  return (
    <div className="absolute bg-[#ecfdf5] border border-[#a4f4cf] border-solid h-[21.711px] left-[8px] overflow-clip rounded-[8px] top-[14.71px] w-[73.813px]" data-name="Rn">
      <Icon32 />
      <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[15.714px] left-[24px] not-italic text-[#007a55] text-[11px] top-[2px] tracking-[0.0645px] whitespace-nowrap">ACTIVE</p>
    </div>
  );
}

function Br58() {
  return (
    <div className="absolute h-[51.281px] left-[859.06px] top-0 w-[101.336px]" data-name="Br">
      <Rn7 />
    </div>
  );
}

function Br59() {
  return (
    <div className="absolute h-[51.281px] left-[960.4px] top-0 w-[96.68px]" data-name="Br">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[17.143px] left-[8px] not-italic text-[#717182] text-[12px] top-[18.14px] whitespace-nowrap">Aug 1, 2025</p>
    </div>
  );
}

function Br60() {
  return (
    <div className="absolute h-[51.281px] left-[1057.08px] top-0 w-[100.203px]" data-name="Br">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[17.143px] left-[8px] not-italic text-[#717182] text-[12px] top-[18.14px] whitespace-nowrap">Sep 2, 2025</p>
    </div>
  );
}

function Br61() {
  return (
    <div className="absolute h-[51.281px] left-[1157.28px] top-0 w-[90.945px]" data-name="Br">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[17.143px] left-[8px] not-italic text-[12px] text-[rgba(113,113,130,0.5)] top-[18.14px] whitespace-nowrap">—</p>
    </div>
  );
}

function Icon33() {
  return (
    <div className="absolute left-[8px] size-[16px] top-[8px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p36e45a00} id="Vector" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p1a14b300} id="Vector_2" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p2295f880} id="Vector_3" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Button10() {
  return (
    <div className="absolute left-[21.7px] rounded-[8px] size-[32px] top-[9.64px]" data-name="Button">
      <Icon33 />
    </div>
  );
}

function Br62() {
  return (
    <div className="absolute h-[51.281px] left-[1248.23px] top-0 w-[69.703px]" data-name="Br">
      <Button10 />
    </div>
  );
}

function Wi6() {
  return (
    <div className="absolute border-[rgba(0,0,0,0.1)] border-b border-solid h-[51.281px] left-0 top-[307.69px] w-[1317.93px]" data-name="wi">
      <Br54 />
      <Br55 />
      <Br56 />
      <Br57 />
      <Br58 />
      <Br59 />
      <Br60 />
      <Br61 />
      <Br62 />
    </div>
  );
}

function Icon34() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p19416e00} id="Vector" stroke="var(--stroke-0, #E53935)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p3e059a80} id="Vector_2" stroke="var(--stroke-0, #E53935)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M6.66667 6H5.33333" id="Vector_3" stroke="var(--stroke-0, #E53935)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M10.6667 8.66667H5.33333" id="Vector_4" stroke="var(--stroke-0, #E53935)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M10.6667 11.3333H5.33333" id="Vector_5" stroke="var(--stroke-0, #E53935)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Container51() {
  return (
    <div className="bg-[rgba(229,57,53,0.1)] relative rounded-[8px] shrink-0 size-[32px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon34 />
      </div>
    </div>
  );
}

function Paragraph23() {
  return (
    <div className="h-[18.57px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[18.571px] left-0 not-italic text-[#0a0a0a] text-[13px] top-[0.5px] tracking-[-0.0762px] whitespace-nowrap">Type 7 – City Express</p>
    </div>
  );
}

function Paragraph24() {
  return (
    <div className="h-[15.711px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[15.714px] left-0 not-italic text-[#717182] text-[11px] top-0 tracking-[0.0645px] whitespace-nowrap">LT-0033</p>
    </div>
  );
}

function Container52() {
  return (
    <div className="h-[34.281px] relative shrink-0 w-[130.313px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Paragraph23 />
        <Paragraph24 />
      </div>
    </div>
  );
}

function D6E21() {
  return (
    <div className="absolute content-stretch flex gap-[8px] h-[34.281px] items-center left-[16px] top-[8.5px] w-[208.984px]" data-name="D6e">
      <Container51 />
      <Container52 />
    </div>
  );
}

function Br63() {
  return (
    <div className="absolute h-[51.281px] left-0 top-0 w-[232.984px]" data-name="Br">
      <D6E21 />
    </div>
  );
}

function D6E22() {
  return (
    <div className="absolute h-[18.57px] left-[8px] overflow-clip top-[16.35px] w-[198.336px]" data-name="D6e">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[18.571px] left-0 not-italic text-[#0a0a0a] text-[13px] top-[0.5px] tracking-[-0.0762px] whitespace-nowrap">Agricultural machinery operation</p>
    </div>
  );
}

function Br64() {
  return (
    <div className="absolute h-[51.281px] left-[232.98px] top-0 w-[214.336px]" data-name="Br">
      <D6E22 />
    </div>
  );
}

function Br65() {
  return (
    <div className="absolute h-[51.281px] left-[447.32px] top-0 w-[135.742px]" data-name="Br">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[18.571px] left-[8px] not-italic text-[#0a0a0a] text-[13px] top-[17.14px] tracking-[-0.0762px] whitespace-nowrap">21+ years</p>
    </div>
  );
}

function D6E23() {
  return (
    <div className="absolute h-[17.141px] left-[8px] overflow-clip top-[17.07px] w-[260px]" data-name="D6e">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[17.143px] left-0 not-italic text-[#717182] text-[12px] top-[0.5px] whitespace-nowrap">Express city service for short-distance, high-frequency trips. Priority dispatch during peak hours.</p>
    </div>
  );
}

function Br66() {
  return (
    <div className="absolute h-[51.281px] left-[583.06px] top-0 w-[276px]" data-name="Br">
      <D6E23 />
    </div>
  );
}

function Icon35() {
  return (
    <div className="absolute left-[8px] size-[12px] top-[3.85px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g clipPath="url(#clip0_19_792)" id="Icon">
          <path d={svgPaths.p3e7757b0} id="Vector" stroke="var(--stroke-0, #007A55)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M4.5 6L5.5 7L7.5 5" id="Vector_2" stroke="var(--stroke-0, #007A55)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <defs>
          <clipPath id="clip0_19_792">
            <rect fill="white" height="12" width="12" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Rn8() {
  return (
    <div className="absolute bg-[#ecfdf5] border border-[#a4f4cf] border-solid h-[21.711px] left-[8px] overflow-clip rounded-[8px] top-[14.71px] w-[73.813px]" data-name="Rn">
      <Icon35 />
      <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[15.714px] left-[24px] not-italic text-[#007a55] text-[11px] top-[2px] tracking-[0.0645px] whitespace-nowrap">ACTIVE</p>
    </div>
  );
}

function Br67() {
  return (
    <div className="absolute h-[51.281px] left-[859.06px] top-0 w-[101.336px]" data-name="Br">
      <Rn8 />
    </div>
  );
}

function Br68() {
  return (
    <div className="absolute h-[51.281px] left-[960.4px] top-0 w-[96.68px]" data-name="Br">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[17.143px] left-[8px] not-italic text-[#717182] text-[12px] top-[18.14px] whitespace-nowrap">Jul 22, 2025</p>
    </div>
  );
}

function Br69() {
  return (
    <div className="absolute h-[51.281px] left-[1057.08px] top-0 w-[100.203px]" data-name="Br">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[17.143px] left-[8px] not-italic text-[#717182] text-[12px] top-[18.14px] whitespace-nowrap">Sep 20, 2025</p>
    </div>
  );
}

function Br70() {
  return (
    <div className="absolute h-[51.281px] left-[1157.28px] top-0 w-[90.945px]" data-name="Br">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[17.143px] left-[8px] not-italic text-[12px] text-[rgba(113,113,130,0.5)] top-[18.14px] whitespace-nowrap">—</p>
    </div>
  );
}

function Icon36() {
  return (
    <div className="absolute left-[8px] size-[16px] top-[8px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p36e45a00} id="Vector" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p1a14b300} id="Vector_2" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p2295f880} id="Vector_3" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Button11() {
  return (
    <div className="absolute left-[21.7px] rounded-[8px] size-[32px] top-[9.64px]" data-name="Button">
      <Icon36 />
    </div>
  );
}

function Br71() {
  return (
    <div className="absolute h-[51.281px] left-[1248.23px] top-0 w-[69.703px]" data-name="Br">
      <Button11 />
    </div>
  );
}

function Wi7() {
  return (
    <div className="absolute border-[rgba(0,0,0,0.1)] border-b border-solid h-[51.281px] left-0 top-[358.97px] w-[1317.93px]" data-name="wi">
      <Br63 />
      <Br64 />
      <Br65 />
      <Br66 />
      <Br67 />
      <Br68 />
      <Br69 />
      <Br70 />
      <Br71 />
    </div>
  );
}

function Icon37() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p19416e00} id="Vector" stroke="var(--stroke-0, #E53935)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p3e059a80} id="Vector_2" stroke="var(--stroke-0, #E53935)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M6.66667 6H5.33333" id="Vector_3" stroke="var(--stroke-0, #E53935)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M10.6667 8.66667H5.33333" id="Vector_4" stroke="var(--stroke-0, #E53935)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M10.6667 11.3333H5.33333" id="Vector_5" stroke="var(--stroke-0, #E53935)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Container53() {
  return (
    <div className="bg-[rgba(229,57,53,0.1)] relative rounded-[8px] shrink-0 size-[32px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon37 />
      </div>
    </div>
  );
}

function Paragraph25() {
  return (
    <div className="h-[18.57px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[18.571px] left-0 not-italic text-[#0a0a0a] text-[13px] top-[0.5px] tracking-[-0.0762px] whitespace-nowrap">Type 23 – Autonomous Test</p>
    </div>
  );
}

function Paragraph26() {
  return (
    <div className="h-[15.711px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[15.714px] left-0 not-italic text-[#717182] text-[11px] top-0 tracking-[0.0645px] whitespace-nowrap">LT-0049</p>
    </div>
  );
}

function Container54() {
  return (
    <div className="flex-[1_0_0] h-[34.281px] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Paragraph25 />
        <Paragraph26 />
      </div>
    </div>
  );
}

function D6E24() {
  return (
    <div className="absolute content-stretch flex gap-[8px] h-[34.281px] items-center left-[16px] top-[8.5px] w-[208.984px]" data-name="D6e">
      <Container53 />
      <Container54 />
    </div>
  );
}

function Br72() {
  return (
    <div className="absolute h-[51.281px] left-0 top-0 w-[232.984px]" data-name="Br">
      <D6E24 />
    </div>
  );
}

function D6E25() {
  return (
    <div className="absolute h-[18.57px] left-[8px] overflow-clip top-[16.35px] w-[198.336px]" data-name="D6e">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[18.571px] left-0 not-italic text-[#0a0a0a] text-[13px] top-[0.5px] tracking-[-0.0762px] whitespace-nowrap">Ride-hailing (InnoTaxi Premium)</p>
    </div>
  );
}

function Br73() {
  return (
    <div className="absolute h-[51.281px] left-[232.98px] top-0 w-[214.336px]" data-name="Br">
      <D6E25 />
    </div>
  );
}

function Br74() {
  return (
    <div className="absolute h-[51.281px] left-[447.32px] top-0 w-[135.742px]" data-name="Br">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[18.571px] left-[8px] not-italic text-[#0a0a0a] text-[13px] top-[17.14px] tracking-[-0.0762px] whitespace-nowrap">20+ years</p>
    </div>
  );
}

function D6E26() {
  return (
    <div className="absolute h-[17.141px] left-[8px] overflow-clip top-[17.07px] w-[260px]" data-name="D6e">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[17.143px] left-0 not-italic text-[#717182] text-[12px] top-[0.5px] whitespace-nowrap">Autonomous vehicle testing permit. Requires a safety operator present at all times with manual override capability.</p>
    </div>
  );
}

function Br75() {
  return (
    <div className="absolute h-[51.281px] left-[583.06px] top-0 w-[276px]" data-name="Br">
      <D6E26 />
    </div>
  );
}

function Icon38() {
  return (
    <div className="absolute left-[8px] size-[12px] top-[3.85px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g clipPath="url(#clip0_19_779)" id="Icon">
          <path d={svgPaths.p3e7757b0} id="Vector" stroke="var(--stroke-0, #BB4D00)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M6 3V6L8 7" id="Vector_2" stroke="var(--stroke-0, #BB4D00)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <defs>
          <clipPath id="clip0_19_779">
            <rect fill="white" height="12" width="12" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Rn9() {
  return (
    <div className="absolute bg-[#fffbeb] border border-[#fee685] border-solid h-[21.711px] left-[8px] overflow-clip rounded-[8px] top-[14.71px] w-[70.813px]" data-name="Rn">
      <Icon38 />
      <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[15.714px] left-[24px] not-italic text-[#bb4d00] text-[11px] top-[2px] tracking-[0.0645px] whitespace-nowrap">DRAFT</p>
    </div>
  );
}

function Br76() {
  return (
    <div className="absolute h-[51.281px] left-[859.06px] top-0 w-[101.336px]" data-name="Br">
      <Rn9 />
    </div>
  );
}

function Br77() {
  return (
    <div className="absolute h-[51.281px] left-[960.4px] top-0 w-[96.68px]" data-name="Br">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[17.143px] left-[8px] not-italic text-[#717182] text-[12px] top-[18.14px] whitespace-nowrap">Jun 26, 2025</p>
    </div>
  );
}

function Br78() {
  return (
    <div className="absolute h-[51.281px] left-[1057.08px] top-0 w-[100.203px]" data-name="Br">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[17.143px] left-[8px] not-italic text-[#717182] text-[12px] top-[18.14px] whitespace-nowrap">Aug 14, 2025</p>
    </div>
  );
}

function Br79() {
  return (
    <div className="absolute h-[51.281px] left-[1157.28px] top-0 w-[90.945px]" data-name="Br">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[17.143px] left-[8px] not-italic text-[12px] text-[rgba(113,113,130,0.5)] top-[18.14px] whitespace-nowrap">—</p>
    </div>
  );
}

function Icon39() {
  return (
    <div className="absolute left-[8px] size-[16px] top-[8px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p36e45a00} id="Vector" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p1a14b300} id="Vector_2" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p2295f880} id="Vector_3" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Button12() {
  return (
    <div className="absolute left-[21.7px] rounded-[8px] size-[32px] top-[9.64px]" data-name="Button">
      <Icon39 />
    </div>
  );
}

function Br80() {
  return (
    <div className="absolute h-[51.281px] left-[1248.23px] top-0 w-[69.703px]" data-name="Br">
      <Button12 />
    </div>
  );
}

function Wi8() {
  return (
    <div className="absolute border-[rgba(0,0,0,0.1)] border-b border-solid h-[51.281px] left-0 top-[410.25px] w-[1317.93px]" data-name="wi">
      <Br72 />
      <Br73 />
      <Br74 />
      <Br75 />
      <Br76 />
      <Br77 />
      <Br78 />
      <Br79 />
      <Br80 />
    </div>
  );
}

function Icon40() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p19416e00} id="Vector" stroke="var(--stroke-0, #E53935)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p3e059a80} id="Vector_2" stroke="var(--stroke-0, #E53935)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M6.66667 6H5.33333" id="Vector_3" stroke="var(--stroke-0, #E53935)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M10.6667 8.66667H5.33333" id="Vector_4" stroke="var(--stroke-0, #E53935)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M10.6667 11.3333H5.33333" id="Vector_5" stroke="var(--stroke-0, #E53935)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Container55() {
  return (
    <div className="bg-[rgba(229,57,53,0.1)] relative rounded-[8px] shrink-0 size-[32px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon40 />
      </div>
    </div>
  );
}

function Paragraph27() {
  return (
    <div className="h-[18.57px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[18.571px] left-0 not-italic text-[#0a0a0a] text-[13px] top-[0.5px] tracking-[-0.0762px] whitespace-nowrap">Type 13 – Corporate Fleet</p>
    </div>
  );
}

function Paragraph28() {
  return (
    <div className="h-[15.711px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[15.714px] left-0 not-italic text-[#717182] text-[11px] top-0 tracking-[0.0645px] whitespace-nowrap">LT-0039</p>
    </div>
  );
}

function Container56() {
  return (
    <div className="h-[34.281px] relative shrink-0 w-[156.484px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Paragraph27 />
        <Paragraph28 />
      </div>
    </div>
  );
}

function D6E27() {
  return (
    <div className="absolute content-stretch flex gap-[8px] h-[34.281px] items-center left-[16px] top-[8.5px] w-[208.984px]" data-name="D6e">
      <Container55 />
      <Container56 />
    </div>
  );
}

function Br81() {
  return (
    <div className="absolute h-[50.781px] left-0 top-0 w-[232.984px]" data-name="Br">
      <D6E27 />
    </div>
  );
}

function D6E28() {
  return (
    <div className="absolute h-[18.57px] left-[8px] overflow-clip top-[16.35px] w-[198.336px]" data-name="D6e">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[18.571px] left-0 not-italic text-[#0a0a0a] text-[13px] top-[0.5px] tracking-[-0.0762px] whitespace-nowrap">{`School & educational transport`}</p>
    </div>
  );
}

function Br82() {
  return (
    <div className="absolute h-[50.781px] left-[232.98px] top-0 w-[214.336px]" data-name="Br">
      <D6E28 />
    </div>
  );
}

function Br83() {
  return (
    <div className="absolute h-[50.781px] left-[447.32px] top-0 w-[135.742px]" data-name="Br">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[18.571px] left-[8px] not-italic text-[#0a0a0a] text-[13px] top-[17.14px] tracking-[-0.0762px] whitespace-nowrap">21+ years</p>
    </div>
  );
}

function D6E29() {
  return (
    <div className="absolute h-[17.141px] left-[8px] overflow-clip top-[17.07px] w-[260px]" data-name="D6e">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[17.143px] left-0 not-italic text-[#717182] text-[12px] top-[0.5px] whitespace-nowrap">Corporate fleet management license. Covers company-owned vehicles with centralized dispatch and monitoring.</p>
    </div>
  );
}

function Br84() {
  return (
    <div className="absolute h-[50.781px] left-[583.06px] top-0 w-[276px]" data-name="Br">
      <D6E29 />
    </div>
  );
}

function Icon41() {
  return (
    <div className="absolute left-[8px] size-[12px] top-[3.85px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g clipPath="url(#clip0_19_792)" id="Icon">
          <path d={svgPaths.p3e7757b0} id="Vector" stroke="var(--stroke-0, #007A55)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M4.5 6L5.5 7L7.5 5" id="Vector_2" stroke="var(--stroke-0, #007A55)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <defs>
          <clipPath id="clip0_19_792">
            <rect fill="white" height="12" width="12" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Rn10() {
  return (
    <div className="absolute bg-[#ecfdf5] border border-[#a4f4cf] border-solid h-[21.711px] left-[8px] overflow-clip rounded-[8px] top-[14.71px] w-[73.813px]" data-name="Rn">
      <Icon41 />
      <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[15.714px] left-[24px] not-italic text-[#007a55] text-[11px] top-[2px] tracking-[0.0645px] whitespace-nowrap">ACTIVE</p>
    </div>
  );
}

function Br85() {
  return (
    <div className="absolute h-[50.781px] left-[859.06px] top-0 w-[101.336px]" data-name="Br">
      <Rn10 />
    </div>
  );
}

function Br86() {
  return (
    <div className="absolute h-[50.781px] left-[960.4px] top-0 w-[96.68px]" data-name="Br">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[17.143px] left-[8px] not-italic text-[#717182] text-[12px] top-[18.14px] whitespace-nowrap">Jun 11, 2025</p>
    </div>
  );
}

function Br87() {
  return (
    <div className="absolute h-[50.781px] left-[1057.08px] top-0 w-[100.203px]" data-name="Br">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[17.143px] left-[8px] not-italic text-[#717182] text-[12px] top-[18.14px] whitespace-nowrap">Jun 21, 2025</p>
    </div>
  );
}

function Br88() {
  return (
    <div className="absolute h-[50.781px] left-[1157.28px] top-0 w-[90.945px]" data-name="Br">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[17.143px] left-[8px] not-italic text-[12px] text-[rgba(113,113,130,0.5)] top-[18.14px] whitespace-nowrap">—</p>
    </div>
  );
}

function Icon42() {
  return (
    <div className="absolute left-[8px] size-[16px] top-[8px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p36e45a00} id="Vector" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p1a14b300} id="Vector_2" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p2295f880} id="Vector_3" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Button13() {
  return (
    <div className="absolute left-[21.7px] rounded-[8px] size-[32px] top-[9.64px]" data-name="Button">
      <Icon42 />
    </div>
  );
}

function Br89() {
  return (
    <div className="absolute h-[50.781px] left-[1248.23px] top-0 w-[69.703px]" data-name="Br">
      <Button13 />
    </div>
  );
}

function Wi9() {
  return (
    <div className="absolute h-[50.781px] left-0 top-[461.53px] w-[1317.93px]" data-name="wi">
      <Br81 />
      <Br82 />
      <Br83 />
      <Br84 />
      <Br85 />
      <Br86 />
      <Br87 />
      <Br88 />
      <Br89 />
    </div>
  );
}

function Of() {
  return (
    <div className="absolute h-[512.313px] left-0 top-[40px] w-[1317.93px]" data-name="of">
      <Wi />
      <Wi1 />
      <Wi2 />
      <Wi3 />
      <Wi4 />
      <Wi5 />
      <Wi6 />
      <Wi7 />
      <Wi8 />
      <Wi9 />
    </div>
  );
}

function Table() {
  return (
    <div className="absolute h-[552.313px] left-0 top-0 w-[1317.93px]" data-name="Table">
      <Of />
    </div>
  );
}

function Icon43() {
  return (
    <div className="absolute left-[36.79px] size-[12px] top-[3px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="Icon">
          <path d="M10.5 8L8.5 10L6.5 8" id="Vector" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M8.5 10V2" id="Vector_2" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M1.5 4L3.5 2L5.5 4" id="Vector_3" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M3.5 2V10" id="Vector_4" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function Button14() {
  return (
    <div className="absolute h-[18px] left-[16px] top-[10.75px] w-[48.789px]" data-name="Button">
      <p className="-translate-x-1/2 absolute font-['Inter:Bold',sans-serif] font-bold leading-[18px] left-[16px] not-italic text-[#0a0a0a] text-[12px] text-center top-px whitespace-nowrap">Label</p>
      <Icon43 />
    </div>
  );
}

function HeaderCell() {
  return (
    <div className="absolute bg-[rgba(236,236,240,0.5)] h-[40px] left-0 top-0 w-[232.984px]" data-name="Header Cell">
      <Button14 />
    </div>
  );
}

function Icon44() {
  return (
    <div className="absolute left-[77.03px] size-[12px] top-[3px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="Icon">
          <path d="M10.5 8L8.5 10L6.5 8" id="Vector" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M8.5 10V2" id="Vector_2" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M1.5 4L3.5 2L5.5 4" id="Vector_3" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M3.5 2V10" id="Vector_4" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function Button15() {
  return (
    <div className="absolute h-[18px] left-[8px] top-[10.75px] w-[89.031px]" data-name="Button">
      <p className="-translate-x-1/2 absolute font-['Inter:Bold',sans-serif] font-bold leading-[18px] left-[37.5px] not-italic text-[#0a0a0a] text-[12px] text-center top-px whitespace-nowrap">Purpose For</p>
      <Icon44 />
    </div>
  );
}

function HeaderCell1() {
  return (
    <div className="absolute bg-[rgba(236,236,240,0.5)] h-[40px] left-[232.98px] top-0 w-[214.336px]" data-name="Header Cell">
      <Button15 />
    </div>
  );
}

function Icon45() {
  return (
    <div className="absolute left-[107.74px] size-[12px] top-[3px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="Icon">
          <path d="M10.5 8L8.5 10L6.5 8" id="Vector" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M8.5 10V2" id="Vector_2" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M1.5 4L3.5 2L5.5 4" id="Vector_3" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M3.5 2V10" id="Vector_4" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function Button16() {
  return (
    <div className="absolute h-[18px] left-[8px] top-[10.75px] w-[119.742px]" data-name="Button">
      <p className="-translate-x-1/2 absolute font-['Inter:Bold',sans-serif] font-bold leading-[18px] left-[52px] not-italic text-[#0a0a0a] text-[12px] text-center top-px whitespace-nowrap">Age Requirement</p>
      <Icon45 />
    </div>
  );
}

function HeaderCell2() {
  return (
    <div className="absolute bg-[rgba(236,236,240,0.5)] h-[40px] left-[447.32px] top-0 w-[135.742px]" data-name="Header Cell">
      <Button16 />
    </div>
  );
}

function HeaderCell3() {
  return (
    <div className="absolute bg-[rgba(236,236,240,0.5)] h-[40px] left-[583.06px] top-0 w-[276px]" data-name="Header Cell">
      <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[17.143px] left-[8px] not-italic text-[#0a0a0a] text-[12px] top-[11.68px] whitespace-nowrap">Description</p>
    </div>
  );
}

function Icon46() {
  return (
    <div className="absolute left-[43.41px] size-[12px] top-[3px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="Icon">
          <path d="M10.5 8L8.5 10L6.5 8" id="Vector" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M8.5 10V2" id="Vector_2" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M1.5 4L3.5 2L5.5 4" id="Vector_3" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M3.5 2V10" id="Vector_4" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function Button17() {
  return (
    <div className="absolute h-[18px] left-[8px] top-[10.75px] w-[55.414px]" data-name="Button">
      <p className="-translate-x-1/2 absolute font-['Inter:Bold',sans-serif] font-bold leading-[18px] left-[20.5px] not-italic text-[#0a0a0a] text-[12px] text-center top-px whitespace-nowrap">Status</p>
      <Icon46 />
    </div>
  );
}

function HeaderCell4() {
  return (
    <div className="absolute bg-[rgba(236,236,240,0.5)] h-[40px] left-[859.06px] top-0 w-[101.336px]" data-name="Header Cell">
      <Button17 />
    </div>
  );
}

function Icon47() {
  return (
    <div className="absolute left-[68.68px] size-[12px] top-[3px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="Icon">
          <path d="M10.5 8L8.5 10L6.5 8" id="Vector" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M8.5 10V2" id="Vector_2" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M1.5 4L3.5 2L5.5 4" id="Vector_3" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M3.5 2V10" id="Vector_4" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function Button18() {
  return (
    <div className="absolute h-[18px] left-[8px] top-[10.75px] w-[80.68px]" data-name="Button">
      <p className="-translate-x-1/2 absolute font-['Inter:Bold',sans-serif] font-bold leading-[18px] left-[32px] not-italic text-[#0a0a0a] text-[12px] text-center top-px whitespace-nowrap">Created At</p>
      <Icon47 />
    </div>
  );
}

function HeaderCell5() {
  return (
    <div className="absolute bg-[rgba(236,236,240,0.5)] h-[40px] left-[960.4px] top-0 w-[96.68px]" data-name="Header Cell">
      <Button18 />
    </div>
  );
}

function Icon48() {
  return (
    <div className="absolute left-[72.2px] size-[12px] top-[3px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="Icon">
          <path d="M10.5 8L8.5 10L6.5 8" id="Vector" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M8.5 10V2" id="Vector_2" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M1.5 4L3.5 2L5.5 4" id="Vector_3" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M3.5 2V10" id="Vector_4" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function Button19() {
  return (
    <div className="absolute h-[18px] left-[8px] top-[10.75px] w-[84.203px]" data-name="Button">
      <p className="-translate-x-1/2 absolute font-['Inter:Bold',sans-serif] font-bold leading-[18px] left-[34.5px] not-italic text-[#0a0a0a] text-[12px] text-center top-px whitespace-nowrap">Updated At</p>
      <Icon48 />
    </div>
  );
}

function HeaderCell6() {
  return (
    <div className="absolute bg-[rgba(236,236,240,0.5)] h-[40px] left-[1057.08px] top-0 w-[100.203px]" data-name="Header Cell">
      <Button19 />
    </div>
  );
}

function HeaderCell7() {
  return (
    <div className="absolute bg-[rgba(236,236,240,0.5)] h-[40px] left-[1157.28px] top-0 w-[90.945px]" data-name="Header Cell">
      <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[17.143px] left-[8px] not-italic text-[#0a0a0a] text-[12px] top-[11.68px] whitespace-nowrap">Deleted At</p>
    </div>
  );
}

function HeaderCell8() {
  return (
    <div className="absolute bg-[rgba(236,236,240,0.5)] h-[40px] left-[1248.23px] top-0 w-[69.703px]" data-name="Header Cell">
      <p className="-translate-x-full absolute font-['Inter:Bold',sans-serif] font-bold leading-[17.143px] left-[54px] not-italic text-[#0a0a0a] text-[12px] text-right top-[11.68px] whitespace-nowrap">Actions</p>
    </div>
  );
}

function TableRow() {
  return (
    <div className="absolute bg-[rgba(236,236,240,0.5)] border-[rgba(0,0,0,0.1)] border-b border-solid h-[40px] left-0 top-0 w-[1317.93px]" data-name="Table Row">
      <HeaderCell />
      <HeaderCell1 />
      <HeaderCell2 />
      <HeaderCell3 />
      <HeaderCell4 />
      <HeaderCell5 />
      <HeaderCell6 />
      <HeaderCell7 />
      <HeaderCell8 />
    </div>
  );
}

function TableHeader() {
  return (
    <div className="absolute h-[40px] left-0 top-0 w-[1317.93px]" data-name="Table Header">
      <TableRow />
    </div>
  );
}

function Container36() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-[1245px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <Table />
        <TableHeader />
      </div>
    </div>
  );
}

function Paragraph29() {
  return (
    <div className="flex-[1_0_0] h-[18px] min-h-px min-w-px relative" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[0] left-0 not-italic text-[#717182] text-[12px] top-px whitespace-nowrap">
          <span className="leading-[18px]">{`Showing `}</span>
          <span className="leading-[18px] text-[#0a0a0a]">1</span>
          <span className="leading-[18px]">{` to `}</span>
          <span className="leading-[18px] text-[#0a0a0a]">10</span>
          <span className="leading-[18px]">{` of `}</span>
          <span className="leading-[18px] text-[#0a0a0a]">50</span>
          <span className="leading-[18px]">{` types`}</span>
        </p>
      </div>
    </div>
  );
}

function Text4() {
  return (
    <div className="h-[18px] relative shrink-0 w-[33.484px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[18px] left-0 not-italic text-[#717182] text-[12px] top-px whitespace-nowrap">Rows:</p>
      </div>
    </div>
  );
}

function PrimitiveSpan2() {
  return (
    <div className="h-[18px] relative shrink-0 w-[13.539px]" data-name="Primitive.span">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center overflow-clip relative rounded-[inherit] size-full">
        <p className="font-['Inter:Medium',sans-serif] font-medium leading-[18px] not-italic relative shrink-0 text-[#0a0a0a] text-[12px] text-center whitespace-nowrap">10</p>
      </div>
    </div>
  );
}

function Icon49() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon" opacity="0.5">
          <path d="M4 6L8 10L12 6" id="Vector" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function PrimitiveButton1() {
  return (
    <div className="bg-white flex-[1_0_0] h-[36px] min-h-px min-w-px relative rounded-[8px]" data-name="Primitive.button">
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between px-[13px] py-px relative size-full">
          <PrimitiveSpan2 />
          <Icon49 />
        </div>
      </div>
    </div>
  );
}

function Container59() {
  return (
    <div className="h-[36px] relative shrink-0 w-[109.484px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[6px] items-center relative size-full">
        <Text4 />
        <PrimitiveButton1 />
      </div>
    </div>
  );
}

function Container58() {
  return (
    <div className="h-[36px] relative shrink-0 w-[277.688px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] items-center relative size-full">
        <Paragraph29 />
        <Container59 />
      </div>
    </div>
  );
}

function Icon50() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d="M10 12L6 8L10 4" id="Vector" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Button20() {
  return (
    <div className="bg-white opacity-50 relative rounded-[8px] shrink-0 size-[32px]" data-name="Button">
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center p-px relative size-full">
        <Icon50 />
      </div>
    </div>
  );
}

function Button21() {
  return (
    <div className="bg-[#e53935] relative rounded-[8px] shrink-0 size-[32px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <p className="font-['Inter:Medium',sans-serif] font-medium leading-[18px] not-italic relative shrink-0 text-[12px] text-center text-white whitespace-nowrap">1</p>
      </div>
    </div>
  );
}

function Button22() {
  return (
    <div className="bg-white relative rounded-[8px] shrink-0 size-[32px]" data-name="Button">
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center p-px relative size-full">
        <p className="font-['Inter:Medium',sans-serif] font-medium leading-[18px] not-italic relative shrink-0 text-[#0a0a0a] text-[12px] text-center whitespace-nowrap">2</p>
      </div>
    </div>
  );
}

function Button23() {
  return (
    <div className="bg-white relative rounded-[8px] shrink-0 size-[32px]" data-name="Button">
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center p-px relative size-full">
        <p className="font-['Inter:Medium',sans-serif] font-medium leading-[18px] not-italic relative shrink-0 text-[#0a0a0a] text-[12px] text-center whitespace-nowrap">3</p>
      </div>
    </div>
  );
}

function Button24() {
  return (
    <div className="bg-white relative rounded-[8px] shrink-0 size-[32px]" data-name="Button">
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center p-px relative size-full">
        <p className="font-['Inter:Medium',sans-serif] font-medium leading-[18px] not-italic relative shrink-0 text-[#0a0a0a] text-[12px] text-center whitespace-nowrap">4</p>
      </div>
    </div>
  );
}

function Button25() {
  return (
    <div className="bg-white relative rounded-[8px] shrink-0 size-[32px]" data-name="Button">
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center p-px relative size-full">
        <p className="font-['Inter:Medium',sans-serif] font-medium leading-[18px] not-italic relative shrink-0 text-[#0a0a0a] text-[12px] text-center whitespace-nowrap">5</p>
      </div>
    </div>
  );
}

function Icon51() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d="M6 12L10 8L6 4" id="Vector" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Button26() {
  return (
    <div className="bg-white flex-[1_0_0] h-[32px] min-h-px min-w-px relative rounded-[8px]" data-name="Button">
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center p-px relative size-full">
        <Icon51 />
      </div>
    </div>
  );
}

function Container60() {
  return (
    <div className="h-[32px] relative shrink-0 w-[248px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4px] items-center relative size-full">
        <Button20 />
        <Button21 />
        <Button22 />
        <Button23 />
        <Button24 />
        <Button25 />
        <Button26 />
      </div>
    </div>
  );
}

function Container57() {
  return (
    <div className="h-[61px] relative shrink-0 w-[1245px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[rgba(0,0,0,0.1)] border-solid border-t inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between pt-px px-[16px] relative size-full">
        <Container58 />
        <Container60 />
      </div>
    </div>
  );
}

function Container35() {
  return (
    <div className="bg-white flex-[1_0_0] min-h-px min-w-px relative rounded-[14px] w-[1247px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip p-px relative rounded-[inherit] size-full">
        <Container36 />
        <Container57 />
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[14px]" />
    </div>
  );
}

function U6E() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-[1247px]" data-name="U6e">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[24px] items-start relative size-full">
        <Container4 />
        <Container6 />
        <Container33 />
        <Container35 />
      </div>
    </div>
  );
}

function MainContent() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-[1295px]" data-name="Main Content">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pl-[24px] py-[24px] relative size-full">
          <U6E />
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

function Text5() {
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

function Container63() {
  return (
    <div className="h-[32px] relative shrink-0 w-[100.016px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[10px] items-center relative size-full">
        <ImageInnoTaxi />
        <Text5 />
      </div>
    </div>
  );
}

function Container62() {
  return (
    <div className="h-[73px] relative shrink-0 w-[255px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e5e5e5] border-b border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between pb-px pl-[24px] pr-[130.984px] relative size-full">
        <Container63 />
      </div>
    </div>
  );
}

function Icon52() {
  return (
    <div className="absolute left-[12px] size-[20px] top-[12px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.p1fc96a00} id="Vector" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p33089d00} id="Vector_2" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p49cfa80} id="Vector_3" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p1cfbf300} id="Vector_4" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function Mue() {
  return (
    <div className="absolute h-[24px] left-[44px] top-[10px] w-[67.672px]" data-name="mue">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[24px] left-0 not-italic text-[#717182] text-[16px] top-[-0.5px] tracking-[-0.3125px] whitespace-nowrap">Overview</p>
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
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[10px] w-[231px]" data-name="Link">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Icon52 />
        <Mue />
        <Mue1 />
      </div>
    </div>
  );
}

function Container64() {
  return (
    <div className="absolute content-stretch flex flex-col h-[44px] items-start left-[12px] top-[16px] w-[231px]" data-name="Container">
      <Link />
    </div>
  );
}

function Icon53() {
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
        <Icon53 />
        <Mue2 />
        <Mue3 />
      </div>
    </div>
  );
}

function Container65() {
  return (
    <div className="absolute content-stretch flex flex-col h-[44px] items-start left-[12px] top-[64px] w-[231px]" data-name="Container">
      <Link1 />
    </div>
  );
}

function Icon54() {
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

function Rn11() {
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
        <Icon54 />
        <Mue4 />
        <Rn11 />
        <Mue5 />
      </div>
    </div>
  );
}

function Container66() {
  return (
    <div className="absolute content-stretch flex flex-col h-[44px] items-start left-[12px] top-[112px] w-[231px]" data-name="Container">
      <Link2 />
    </div>
  );
}

function Icon55() {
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

function Text6() {
  return (
    <div className="absolute h-[24px] left-[44px] top-[10px] w-[52.773px]" data-name="Text">
      <p className="-translate-x-1/2 absolute font-['Inter:Medium',sans-serif] font-medium leading-[24px] left-[26.5px] not-italic text-[#717182] text-[16px] text-center top-[-0.5px] tracking-[-0.3125px] whitespace-nowrap">Drivers</p>
    </div>
  );
}

function Icon56() {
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

function Button27() {
  return (
    <div className="absolute h-[44px] left-0 rounded-[10px] top-0 w-[231px]" data-name="Button">
      <Icon55 />
      <Text6 />
      <Icon56 />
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

function Container68() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[2px] h-[110.5px] items-start left-[16px] pl-[17px] top-[46px] w-[215px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e5e5e5] border-l border-solid inset-0 pointer-events-none" />
      <Link3 />
      <Link4 />
      <Link5 />
    </div>
  );
}

function Container67() {
  return (
    <div className="absolute h-[156.5px] left-[12px] top-[160px] w-[231px]" data-name="Container">
      <Button27 />
      <Container68 />
    </div>
  );
}

function Icon57() {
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
        <Icon57 />
        <Mue10 />
        <Mue11 />
      </div>
    </div>
  );
}

function Container69() {
  return (
    <div className="absolute content-stretch flex flex-col h-[44px] items-start left-[12px] top-[320.5px] w-[231px]" data-name="Container">
      <Link6 />
    </div>
  );
}

function Icon58() {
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
        <Icon58 />
        <Mue12 />
        <Mue13 />
      </div>
    </div>
  );
}

function Container70() {
  return (
    <div className="absolute content-stretch flex flex-col h-[44px] items-start left-[12px] top-[368.5px] w-[231px]" data-name="Container">
      <Link7 />
    </div>
  );
}

function Icon59() {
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
      <Icon59 />
      <Mue14 />
    </div>
  );
}

function Paragraph30() {
  return (
    <div className="absolute h-[15px] left-[12px] top-[476.5px] w-[231px]" data-name="Paragraph">
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[15px] left-[12px] not-italic text-[10px] text-[rgba(113,113,130,0.6)] top-[0.5px] tracking-[1.1172px] uppercase whitespace-nowrap">{`Master Data `}</p>
    </div>
  );
}

function Icon60() {
  return (
    <div className="absolute left-[12px] size-[20px] top-[12px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.p3713e00} id="Vector" stroke="var(--stroke-0, #171717)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.pd2076c0} id="Vector_2" stroke="var(--stroke-0, #171717)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d="M8.33333 7.5H6.66667" id="Vector_3" stroke="var(--stroke-0, #171717)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d="M13.3333 10.8333H6.66667" id="Vector_4" stroke="var(--stroke-0, #171717)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d="M13.3333 14.1667H6.66667" id="Vector_5" stroke="var(--stroke-0, #171717)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function Text7() {
  return (
    <div className="absolute h-[24px] left-[44px] top-[10px] w-[73.344px]" data-name="Text">
      <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[24px] left-0 not-italic text-[#171717] text-[16px] top-[-0.5px] tracking-[-0.3125px] whitespace-nowrap">License</p>
    </div>
  );
}

function Text8() {
  return (
    <div className="absolute bg-[#fef3c6] border border-[#ffd230] border-solid h-[12px] left-[129.34px] rounded-[4px] top-[16px] w-[59.656px]" data-name="Text">
      <p className="-translate-x-1/2 absolute font-['Inter:Medium',sans-serif] font-medium leading-[8px] left-[29.5px] not-italic text-[#bb4d00] text-[8px] text-center top-[1.5px] tracking-[0.4057px] uppercase whitespace-nowrap">Not Ready</p>
    </div>
  );
}

function Icon61() {
  return (
    <div className="absolute left-[205px] size-[14px] top-[15px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Icon">
          <path d="M3.5 5.25L7 8.75L10.5 5.25" id="Vector" stroke="var(--stroke-0, #171717)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
        </g>
      </svg>
    </div>
  );
}

function Button28() {
  return (
    <div className="absolute bg-[#f5f5f5] h-[44px] left-0 rounded-[10px] top-0 w-[231px]" data-name="Button">
      <Icon60 />
      <Text7 />
      <Text8 />
      <Icon61 />
    </div>
  );
}

function Mue15() {
  return <div className="absolute bg-[#171717] left-[12px] opacity-60 rounded-[16777200px] size-[6px] top-[14.75px]" data-name="mue" />;
}

function Link9() {
  return (
    <div className="bg-[#f5f5f5] h-[35.5px] relative rounded-[8px] shrink-0 w-full" data-name="Link">
      <Mue15 />
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[19.5px] left-[26px] not-italic text-[#171717] text-[13px] top-[9px] tracking-[-0.0762px] whitespace-nowrap">Driver License Type</p>
    </div>
  );
}

function Mue16() {
  return <div className="absolute bg-[#717182] left-[12px] opacity-60 rounded-[16777200px] size-[6px] top-[14.75px]" data-name="mue" />;
}

function Link10() {
  return (
    <div className="h-[35.5px] relative rounded-[8px] shrink-0 w-full" data-name="Link">
      <Mue16 />
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[19.5px] left-[26px] not-italic text-[#717182] text-[13px] top-[9px] tracking-[-0.0762px] whitespace-nowrap">Driver License Policy</p>
    </div>
  );
}

function Container72() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[2px] h-[73px] items-start left-[16px] pl-[17px] top-[46px] w-[215px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e5e5e5] border-l border-solid inset-0 pointer-events-none" />
      <Link9 />
      <Link10 />
    </div>
  );
}

function Container71() {
  return (
    <div className="absolute h-[119px] left-[12px] top-[499.5px] w-[231px]" data-name="Container">
      <Button28 />
      <Container72 />
    </div>
  );
}

function Icon62() {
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

function Text9() {
  return (
    <div className="absolute h-[48px] left-[44px] top-[10px] w-[73.344px]" data-name="Text">
      <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[24px] left-0 not-italic text-[#717182] text-[16px] top-[-0.5px] tracking-[-0.3125px] w-[43px]">Blood Type</p>
    </div>
  );
}

function Text10() {
  return (
    <div className="absolute bg-[#fef3c6] border border-[#ffd230] border-solid h-[12px] left-[129.34px] rounded-[4px] top-[28px] w-[59.656px]" data-name="Text">
      <p className="-translate-x-1/2 absolute font-['Inter:Medium',sans-serif] font-medium leading-[8px] left-[29.5px] not-italic text-[#bb4d00] text-[8px] text-center top-[1.5px] tracking-[0.4057px] uppercase whitespace-nowrap">Not Ready</p>
    </div>
  );
}

function Icon63() {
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

function Button29() {
  return (
    <div className="absolute h-[68px] left-[12px] rounded-[10px] top-[622.5px] w-[231px]" data-name="Button">
      <Icon62 />
      <Text9 />
      <Text10 />
      <Icon63 />
    </div>
  );
}

function Navigation() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-[255px]" data-name="Navigation">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <Container64 />
        <Container65 />
        <Container66 />
        <Container67 />
        <Container69 />
        <Container70 />
        <Link8 />
        <Paragraph30 />
        <Container71 />
        <Button29 />
      </div>
    </div>
  );
}

function Paragraph31() {
  return (
    <div className="h-[21px] overflow-clip relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[21px] left-0 not-italic text-[#0a0a0a] text-[14px] top-0 tracking-[-0.1504px] whitespace-nowrap">John Doe</p>
    </div>
  );
}

function Paragraph32() {
  return (
    <div className="h-[18px] overflow-clip relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[18px] left-0 not-italic text-[#717182] text-[12px] top-px whitespace-nowrap">john@example.com</p>
    </div>
  );
}

function Container75() {
  return (
    <div className="absolute content-stretch flex flex-col h-[39px] items-start left-[48px] top-0 w-[147px]" data-name="Container">
      <Paragraph31 />
      <Paragraph32 />
    </div>
  );
}

function Icon64() {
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

function Button30() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[207px] size-[16px] top-[11.5px]" data-name="Button">
      <Icon64 />
    </div>
  );
}

function PrimitiveImg1() {
  return (
    <div className="flex-[1_0_0] h-[36px] min-h-px min-w-px relative" data-name="Primitive.img">
      <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPrimitiveImg} />
    </div>
  );
}

function PrimitiveSpan3() {
  return (
    <div className="absolute content-stretch flex items-start left-0 overflow-clip rounded-[16777200px] size-[36px] top-[1.5px]" data-name="Primitive.span">
      <PrimitiveImg1 />
    </div>
  );
}

function Container74() {
  return (
    <div className="h-[39px] relative shrink-0 w-full" data-name="Container">
      <Container75 />
      <Button30 />
      <PrimitiveSpan3 />
    </div>
  );
}

function Container73() {
  return (
    <div className="h-[72px] relative shrink-0 w-[255px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e5e5e5] border-solid border-t inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[17px] px-[16px] relative size-full">
        <Container74 />
      </div>
    </div>
  );
}

function Container61() {
  return (
    <div className="content-stretch flex flex-col h-[1118px] items-start relative shrink-0 w-full" data-name="Container">
      <Container62 />
      <Navigation />
      <Container73 />
    </div>
  );
}

function Sidebar() {
  return (
    <div className="absolute bg-[#fafafa] content-stretch flex flex-col h-[1118px] items-start left-0 pr-px top-0 w-[256px]" data-name="Sidebar">
      <div aria-hidden="true" className="absolute border-[#e5e5e5] border-r border-solid inset-0 pointer-events-none" />
      <Container61 />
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