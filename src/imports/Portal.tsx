import svgPaths from "./svg-zzu7pfvtlw";
import imgImage from "figma:asset/8d8e8db1766303df703d501125f10b1d295cf64c.png";

function Image() {
  return (
    <div className="absolute left-[12px] rounded-[6px] size-[14px] top-[6px]" data-name="Image">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[6px] size-full" src={imgImage} />
    </div>
  );
}

function Container2() {
  return (
    <div className="absolute bg-[#fef2f2] h-[26px] left-0 rounded-[16777200px] top-0 w-[116.133px]" data-name="Container">
      <Image />
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[18px] left-[32px] not-italic text-[#e53935] text-[12px] top-[5px] whitespace-nowrap">Admin Portal</p>
    </div>
  );
}

function Heading() {
  return (
    <div className="absolute h-[39px] left-0 top-[42px] w-[420px]" data-name="Heading 1">
      <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[39px] left-0 not-italic text-[#0a0a0a] text-[26px] top-0 tracking-[0.2158px] whitespace-nowrap">Welcome back</p>
    </div>
  );
}

function Paragraph() {
  return (
    <div className="absolute h-[21px] left-0 top-[87px] w-[420px]" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[21px] left-0 not-italic text-[#717182] text-[14px] top-0 tracking-[-0.1504px] whitespace-nowrap">Sign in to the InnoTaxi Service admin dashboard</p>
    </div>
  );
}

function Container1() {
  return (
    <div className="h-[108px] relative shrink-0 w-full" data-name="Container">
      <Container2 />
      <Heading />
      <Paragraph />
    </div>
  );
}

function PrimitiveLabel() {
  return (
    <div className="content-stretch flex h-[19.5px] items-center relative shrink-0 w-full" data-name="Primitive.label">
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[19.5px] not-italic relative shrink-0 text-[#717182] text-[13px] tracking-[-0.0762px] whitespace-nowrap">Email Address</p>
    </div>
  );
}

function Sn() {
  return (
    <div className="absolute bg-white h-[48px] left-0 rounded-[14px] top-0 w-[420px]" data-name="Sn">
      <div className="content-stretch flex items-center overflow-clip pl-[40px] pr-[12px] py-[4px] relative rounded-[inherit] size-full">
        <p className="font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[#717182] text-[14px] tracking-[-0.1504px] whitespace-nowrap">admin@innotaxi.com</p>
      </div>
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[14px]" />
    </div>
  );
}

function Icon() {
  return (
    <div className="absolute left-[14px] size-[16px] top-[16px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p17070980} id="Vector" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.6" strokeWidth="1.33333" />
          <path d={svgPaths.p120c8200} id="Vector_2" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.6" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Container4() {
  return (
    <div className="h-[48px] relative shrink-0 w-full" data-name="Container">
      <Sn />
      <Icon />
    </div>
  );
}

function Container3() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[6px] h-[73.5px] items-start left-0 top-0 w-[420px]" data-name="Container">
      <PrimitiveLabel />
      <Container4 />
    </div>
  );
}

function PrimitiveLabel1() {
  return (
    <div className="h-[19.5px] relative shrink-0 w-[59.641px]" data-name="Primitive.label">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center relative size-full">
        <p className="font-['Inter:Medium',sans-serif] font-medium leading-[19.5px] not-italic relative shrink-0 text-[#717182] text-[13px] tracking-[-0.0762px] whitespace-nowrap">Password</p>
      </div>
    </div>
  );
}

function Link() {
  return (
    <div className="h-[18px] relative shrink-0 w-[100.773px]" data-name="Link">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[18px] left-0 not-italic text-[#e53935] text-[12px] top-px whitespace-nowrap">Forgot password?</p>
      </div>
    </div>
  );
}

function Container6() {
  return (
    <div className="content-stretch flex h-[19.5px] items-center justify-between relative shrink-0 w-full" data-name="Container">
      <PrimitiveLabel1 />
      <Link />
    </div>
  );
}

function Sn1() {
  return (
    <div className="absolute bg-white h-[48px] left-0 rounded-[14px] top-0 w-[420px]" data-name="Sn">
      <div className="content-stretch flex items-center overflow-clip px-[40px] py-[4px] relative rounded-[inherit] size-full">
        <p className="font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[#717182] text-[14px] tracking-[-0.1504px] whitespace-nowrap">Enter your password</p>
      </div>
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[14px]" />
    </div>
  );
}

function Icon1() {
  return (
    <div className="absolute left-[14px] size-[16px] top-[16px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p18f7f580} id="Vector" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.6" strokeWidth="1.33333" />
          <path d={svgPaths.p4317f80} id="Vector_2" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.6" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Icon2() {
  return (
    <div className="h-[16px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-[20.84%_8.33%]" data-name="Vector">
        <div className="absolute inset-[-7.14%_-5%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.6673 10.6658">
            <path d={svgPaths.pb85f580} id="Vector" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.6" strokeWidth="1.33333" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[37.5%]" data-name="Vector">
        <div className="absolute inset-[-16.67%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.33333 5.33333">
            <path d={svgPaths.p36446d40} id="Vector" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.6" strokeWidth="1.33333" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Button() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[390px] size-[16px] top-[16px]" data-name="Button">
      <Icon2 />
    </div>
  );
}

function Container7() {
  return (
    <div className="h-[48px] relative shrink-0 w-full" data-name="Container">
      <Sn1 />
      <Icon1 />
      <Button />
    </div>
  );
}

function Container5() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[6px] h-[73.5px] items-start left-0 top-[93.5px] w-[420px]" data-name="Container">
      <Container6 />
      <Container7 />
    </div>
  );
}

function PrimitiveButton() {
  return (
    <div className="bg-[#f3f3f5] relative rounded-[4px] shrink-0 size-[16px]" data-name="Primitive.button">
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[4px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]" />
    </div>
  );
}

function Label() {
  return (
    <div className="h-[19.5px] relative shrink-0 w-[186.516px]" data-name="Label">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[19.5px] left-0 not-italic text-[#717182] text-[13px] top-px tracking-[-0.0762px] whitespace-nowrap">Keep me signed in for 30 days</p>
      </div>
    </div>
  );
}

function Container8() {
  return (
    <div className="absolute content-stretch flex gap-[8px] h-[19.5px] items-center left-0 top-[187px] w-[420px]" data-name="Container">
      <PrimitiveButton />
      <Label />
    </div>
  );
}

function Icon3() {
  return (
    <div className="absolute left-[274.83px] size-[16px] top-[16px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d="M3.33333 8H12.6667" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p1d405500} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Button1() {
  return (
    <div className="absolute bg-[#e53935] h-[48px] left-0 rounded-[14px] top-[226.5px] w-[420px]" data-name="Button">
      <p className="-translate-x-1/2 absolute font-['Inter:Medium',sans-serif] font-medium leading-[20px] left-[198.67px] not-italic text-[14px] text-center text-white top-[14.5px] tracking-[-0.1504px] whitespace-nowrap">Sign In to Dashboard</p>
      <Icon3 />
    </div>
  );
}

function Container9() {
  return <div className="absolute h-0 left-0 top-[302.5px] w-[420px]" data-name="Container" />;
}

function Image1() {
  return (
    <div className="absolute left-0 rounded-[6px] size-[14px] top-[2px]" data-name="Image">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[6px] size-full" src={imgImage} />
    </div>
  );
}

function Paragraph1() {
  return (
    <div className="h-[18px] relative shrink-0 w-[123.016px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Image1 />
        <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[18px] left-[20px] not-italic text-[#e53935] text-[12px] top-px whitespace-nowrap">Demo Credentials</p>
      </div>
    </div>
  );
}

function Button2() {
  return (
    <div className="bg-white h-[26.5px] relative rounded-[8px] shrink-0 w-[61.352px]" data-name="Button">
      <div aria-hidden="true" className="absolute border border-[#ffc9c9] border-solid inset-0 pointer-events-none rounded-[8px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_0px_rgba(0,0,0,0.1)]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Inter:Medium',sans-serif] font-medium leading-[16.5px] left-[31.5px] not-italic text-[#e53935] text-[11px] text-center top-[5.5px] tracking-[0.0645px] whitespace-nowrap">Auto Fill</p>
      </div>
    </div>
  );
}

function Container11() {
  return (
    <div className="content-stretch flex h-[26.5px] items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Paragraph1 />
      <Button2 />
    </div>
  );
}

function Paragraph2() {
  return (
    <div className="h-[18px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[0] left-0 not-italic text-[0px] text-[12px] text-[rgba(193,0,7,0.6)] top-px whitespace-nowrap">
        <span className="leading-[18px]">{`Email: `}</span>
        <span className="font-['Inter:Medium',sans-serif] font-medium leading-[18px] text-[#9f0712]">admin@innotaxi.com</span>
      </p>
    </div>
  );
}

function Paragraph3() {
  return (
    <div className="h-[18px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[0] left-0 not-italic text-[0px] text-[12px] text-[rgba(193,0,7,0.6)] top-px whitespace-nowrap">
        <span className="leading-[18px]">{`Password: `}</span>
        <span className="font-['Inter:Medium',sans-serif] font-medium leading-[18px] text-[#9f0712]">admin123</span>
      </p>
    </div>
  );
}

function Container12() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] h-[38px] items-start relative shrink-0 w-full" data-name="Container">
      <Paragraph2 />
      <Paragraph3 />
    </div>
  );
}

function Container10() {
  return (
    <div className="absolute bg-[rgba(254,242,242,0.8)] content-stretch flex flex-col gap-[8px] h-[106.5px] items-start left-0 pb-px pt-[17px] px-[17px] rounded-[14px] top-[322.5px] w-[420px]" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#ffe2e2] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <Container11 />
      <Container12 />
    </div>
  );
}

function Container14() {
  return (
    <div className="flex-[1_0_0] h-px min-h-px min-w-px relative" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-solid border-t inset-0 pointer-events-none" />
    </div>
  );
}

function Container13() {
  return (
    <div className="absolute content-stretch flex h-0 items-center left-0 top-[302.5px] w-[420px]" data-name="Container">
      <Container14 />
    </div>
  );
}

function Form() {
  return (
    <div className="h-[429px] relative shrink-0 w-full" data-name="Form">
      <Container3 />
      <Container5 />
      <Container8 />
      <Button1 />
      <Container9 />
      <Container10 />
      <Container13 />
    </div>
  );
}

function Vce() {
  return (
    <div className="h-[569px] relative shrink-0 w-[420px]" data-name="Vce">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[32px] items-start relative size-full">
        <Container1 />
        <Form />
      </div>
    </div>
  );
}

function Container() {
  return (
    <div className="absolute bg-[#f9fafb] content-stretch flex h-[1118px] items-center justify-center left-[775.5px] top-0 w-[775.5px]" data-name="Container">
      <Vce />
    </div>
  );
}

function Container16() {
  return <div className="absolute bg-[rgba(255,255,255,0.05)] left-[487.5px] rounded-[16777200px] size-[384px] top-[-96px]" data-name="Container" />;
}

function Container17() {
  return <div className="absolute bg-[rgba(255,255,255,0.05)] left-[-128px] rounded-[16777200px] size-[500px] top-[746px]" data-name="Container" />;
}

function Container18() {
  return <div className="absolute bg-[rgba(255,255,255,0.05)] left-[325.63px] rounded-[16777200px] size-[256px] top-[559px]" data-name="Container" />;
}

function ImageInnoTaxi() {
  return (
    <div className="relative rounded-[14px] shrink-0 size-[44px]" data-name="Image (InnoTaxi)">
      <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-cover pointer-events-none rounded-[14px] size-full" src={imgImage} />
    </div>
  );
}

function Paragraph4() {
  return (
    <div className="absolute h-[16.5px] left-0 top-[33px] w-[75.703px]" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[16.5px] left-0 not-italic text-[11px] text-[rgba(255,255,255,0.5)] top-[0.5px] tracking-[1.1645px] uppercase whitespace-nowrap">Service</p>
    </div>
  );
}

function Container20() {
  return (
    <div className="h-[49.5px] relative shrink-0 w-[75.703px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[0] left-0 not-italic text-[22px] text-white top-[0.5px] tracking-[-0.2578px] whitespace-nowrap">
          <span className="leading-[33px]">Inno</span>
          <span className="leading-[33px] text-[#ffc9c9]">Taxi</span>
        </p>
        <Paragraph4 />
      </div>
    </div>
  );
}

function Container19() {
  return (
    <div className="absolute content-stretch flex gap-[12px] h-[49.5px] items-center left-[48px] top-[48px] w-[679.5px]" data-name="Container">
      <ImageInnoTaxi />
      <Container20 />
    </div>
  );
}

function Heading1() {
  return (
    <div className="absolute font-['Inter:Medium',sans-serif] font-medium h-[95px] leading-[47.5px] left-0 not-italic text-[38px] top-0 tracking-[0.3711px] w-[679.5px] whitespace-nowrap" data-name="Heading 1">
      <p className="absolute left-0 text-white top-[0.5px]">Your ride,</p>
      <p className="absolute left-0 text-[#ffe2e2] top-[48px]">your way.</p>
    </div>
  );
}

function Paragraph5() {
  return (
    <div className="absolute h-[67.5px] left-0 top-[119px] w-[384px]" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[22.5px] left-0 not-italic text-[15px] text-[rgba(255,255,255,0.7)] top-[-0.5px] tracking-[-0.2344px] w-[345px]">Admin dashboard for managing fleet operations, drivers, passengers, and ride analytics — all in one place.</p>
    </div>
  );
}

function Icon4() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Icon">
          <path d={svgPaths.p1539e500} id="Vector" stroke="var(--stroke-0, #FFE2E2)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d={svgPaths.p37b99980} id="Vector_2" stroke="var(--stroke-0, #FFE2E2)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
        </g>
      </svg>
    </div>
  );
}

function Text() {
  return (
    <div className="flex-[1_0_0] h-[18px] min-h-px min-w-px relative" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[18px] left-0 not-italic text-[12px] text-[rgba(255,255,255,0.9)] top-px whitespace-nowrap">Live Tracking</p>
      </div>
    </div>
  );
}

function Container23() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.15)] content-stretch flex gap-[8px] h-[34px] items-center left-0 px-[16px] rounded-[16777200px] top-[8px] w-[128.711px]" data-name="Container">
      <Icon4 />
      <Text />
    </div>
  );
}

function Icon5() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g clipPath="url(#clip0_1_115)" id="Icon">
          <path d={svgPaths.pc012c00} id="Vector" stroke="var(--stroke-0, #FFE2E2)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d="M7 3.5V7L9.33333 8.16667" id="Vector_2" stroke="var(--stroke-0, #FFE2E2)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
        </g>
        <defs>
          <clipPath id="clip0_1_115">
            <rect fill="white" height="14" width="14" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Text1() {
  return (
    <div className="flex-[1_0_0] h-[18px] min-h-px min-w-px relative" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[18px] left-0 not-italic text-[12px] text-[rgba(255,255,255,0.9)] top-px whitespace-nowrap">24/7 Operations</p>
      </div>
    </div>
  );
}

function Container24() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.15)] content-stretch flex gap-[8px] h-[34px] items-center left-[140.71px] px-[16px] rounded-[16777200px] top-[8px] w-[144.984px]" data-name="Container">
      <Icon5 />
      <Text1 />
    </div>
  );
}

function Icon6() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Icon">
          <path d={svgPaths.pd04fc00} id="Vector" stroke="var(--stroke-0, #FFE2E2)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
        </g>
      </svg>
    </div>
  );
}

function Text2() {
  return (
    <div className="flex-[1_0_0] h-[18px] min-h-px min-w-px relative" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[18px] left-0 not-italic text-[12px] text-[rgba(255,255,255,0.9)] top-px whitespace-nowrap">Secure Platform</p>
      </div>
    </div>
  );
}

function Container25() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.15)] content-stretch flex gap-[8px] h-[34px] items-center left-[297.7px] px-[16px] rounded-[16777200px] top-[8px] w-[144.781px]" data-name="Container">
      <Icon6 />
      <Text2 />
    </div>
  );
}

function Container22() {
  return (
    <div className="absolute h-[42px] left-0 top-[210.5px] w-[679.5px]" data-name="Container">
      <Container23 />
      <Container24 />
      <Container25 />
    </div>
  );
}

function Container21() {
  return (
    <div className="absolute h-[252.5px] left-[48px] top-[448.5px] w-[679.5px]" data-name="Container">
      <Heading1 />
      <Paragraph5 />
      <Container22 />
    </div>
  );
}

function Paragraph6() {
  return (
    <div className="h-[18px] relative shrink-0 w-[254.648px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[18px] left-0 not-italic text-[12px] text-[rgba(255,255,255,0.4)] top-px whitespace-nowrap">© 2026 InnoTaxi Service. Graduation Project.</p>
      </div>
    </div>
  );
}

function Container28() {
  return <div className="bg-white flex-[1_0_0] h-[6px] min-h-px min-w-px rounded-[16777200px]" data-name="Container" />;
}

function Container29() {
  return <div className="bg-[rgba(255,255,255,0.3)] rounded-[16777200px] shrink-0 size-[6px]" data-name="Container" />;
}

function Container30() {
  return <div className="bg-[rgba(255,255,255,0.3)] rounded-[16777200px] shrink-0 size-[6px]" data-name="Container" />;
}

function Container27() {
  return (
    <div className="h-[6px] relative shrink-0 w-[44px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4px] items-start relative size-full">
        <Container28 />
        <Container29 />
        <Container30 />
      </div>
    </div>
  );
}

function Container26() {
  return (
    <div className="absolute content-stretch flex h-[18px] items-center justify-between left-[48px] top-[1052px] w-[679.5px]" data-name="Container">
      <Paragraph6 />
      <Container27 />
    </div>
  );
}

function Container15() {
  return (
    <div className="absolute bg-[#e53935] h-[1118px] left-0 overflow-clip top-0 w-[775.5px]" data-name="Container">
      <Container16 />
      <Container17 />
      <Container18 />
      <Container19 />
      <Container21 />
      <Container26 />
    </div>
  );
}

export default function Portal() {
  return (
    <div className="bg-white relative size-full" data-name="Portal">
      <Container />
      <Container15 />
    </div>
  );
}