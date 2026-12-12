import '../page/experiences.css';
import '../page/stays-transport.css';
import '../page/guides.css';

export function Bone({ width = '100%', height = 12 }: { width?: string; height?: number }) {
  return <span className="content-bone" style={{ width, height }} />;
}

export function HomeServicesSkeleton() {
  return <section className="content-skeleton travel-wrap mx-auto w-[calc(100%-40px)] max-w-[1280px] min-[601px]:w-[calc(100%-72px)] min-[1101px]:w-[calc(100%-128px)] travel-services relative -mt-11">
    <div className="travel-categories grid grid-cols-[repeat(7,minmax(110px,1fr))] overflow-auto rounded-2xl bg-[#f3f1e9] px-2.5 py-4 min-[801px]:grid-cols-7 min-[801px]:rounded-[22px] min-[801px]:px-3 min-[801px]:py-[26px]">
      {Array.from({ length: 7 }, (_, i) => <div key={i} className="flex min-h-[88px] flex-col items-center justify-center gap-2 border-[#d9ddd0] px-2.5 [&+div]:border-l"><Bone width="28px" height={28}/><Bone width="75%" height={14}/><Bone width="90%" height={10}/></div>)}
    </div>
    <div className="travel-section-top mt-10 mb-3.5 flex min-h-10 items-center justify-between gap-5 max-[600px]:mt-[30px]"><Bone width="180px" height={11}/><Bone width="120px" height={12}/></div>
    <div className="travel-experiences grid grid-cols-1 gap-[25px] min-[801px]:grid-cols-[230px_minmax(0,1fr)] min-[801px]:gap-7 min-[1101px]:grid-cols-[270px_minmax(0,1fr)] min-[1101px]:gap-11">
      <div className="flex flex-col gap-3"><Bone width="90%" height={34}/><Bone width="75%" height={34}/><div className="mt-3 flex flex-col gap-2"><Bone/><Bone width="80%"/></div></div>
      <div className="travel-experience-grid grid grid-cols-2 gap-[15px] min-[601px]:grid-cols-4 min-[601px]:gap-4">
        {[0,1,2,3].map(i => <article key={i} className="travel-experience-card overflow-hidden rounded-[14px] bg-[#f1efe8]">
          <div className="relative aspect-[1.05] overflow-hidden min-[601px]:aspect-[1.15]"><Bone height={1000}/></div>
          <div className="relative px-3 pt-3.5 pb-[39px]"><Bone height={18}/><div className="mt-[9px] flex flex-col gap-2"><Bone height={11}/><Bone width="70%" height={11}/></div><div className="mt-3 ml-auto w-[34px]"><Bone height={34}/></div></div>
        </article>)}
      </div>
    </div>
  </section>;
}

export function ExperienceSkeleton() {
  return <div className="experience-directory content-skeleton">
    <section className="exp-hero"><div><Bone width="360px" height={45} /><Bone width="420px" height={16} /><Bone width="220px" height={16} /></div></section>
    <div className="exp-layout">
      <div className="exp-mobile-filter"><Bone width="160px" height={24} /></div>
      <aside className="exp-sidebar"><div className="exp-filter-heading"><Bone height={20} /></div>
        {[6,5,2,5].map((count,index) => <div className="exp-filter-group" key={index}><Bone width="65%" height={16} />{Array.from({length:count},(_,i)=><div className="skeleton-check" key={i}><Bone width="14px" height={14}/><Bone width="70%" /></div>)}</div>)}
      </aside>
      <div className="exp-main">
        <div className="exp-search-panel"><div className="exp-search"><Bone height={34} /></div></div>
        <div className="exp-types">{[0,1,2,3,4,5].map(n=><div className="skeleton-type" key={n}><Bone height={36}/></div>)}</div>
        <div className="exp-toolbar"><Bone width="230px" /><Bone width="130px" height={30}/><Bone width="65px" height={30}/></div>
        <div className="exp-grid">{Array.from({length:6},(_,i)=><article className="exp-card" key={i}>
          <div className="exp-picture"><Bone height={1000}/></div>
          <div className="exp-card-content"><Bone width="75%" height={20}/><div className="skeleton-description"><Bone/><Bone width="80%"/></div>
            <div className="exp-facts"><Bone width="50%"/><Bone width="30%" height={22}/></div>
            <div className="exp-card-footer"><Bone width="34px" height={34}/><Bone width="90px"/><Bone width="65px"/></div>
          </div>
        </article>)}</div>
      </div>
    </div>
  </div>;
}

export function StaysSkeleton() {
  return <div className="st-page content-skeleton"><div className="st-columns">{[0,1].map(column=><section className="st-directory" key={column}>
    <div className="st-directory-inner">
      <div className="st-section-heading"><Bone width="65%" height={32}/><Bone width="90%"/><Bone width="70%"/></div>
      <div className="st-search"><Bone height={34}/><Bone width="100px" height={34}/><Bone width="100px" height={34}/></div>
      <div className="skeleton-results-count"><Bone width="180px"/><Bone width="100px"/></div>
      <div className="st-results grid">{[0,1,2].map(row=><article className="st-card" key={row}>
        <div className="st-photo"><Bone height={1000}/></div>
        <div className="st-info"><Bone height={18}/><Bone width="80%"/><Bone/><Bone width="85%"/><Bone width="70%"/>
          <div className="st-actions"><Bone height={28}/><Bone height={27}/><Bone height={27}/></div>
        </div>
      </article>)}</div><div className="skeleton-view-all"><Bone width="180px" height={14}/></div>
    </div>
  </section>)}</div></div>;
}

export function GuidesSkeleton() {
  return <div className="content-skeleton">
    <div className="guide-toolbar"><div className="guide-search"><Bone height={46}/></div><Bone width="80px"/></div>
    <div className="service-grid guide-grid">{[0,1,2].map(n=><article className="listing guide-card" key={n}>
      <div className="listing-photo"><Bone height={1000}/></div><div className="listing-body">
        <Bone width="60%"/><Bone width="75%" height={30}/><div className="skeleton-description"><Bone/><Bone/><Bone width="65%"/></div>
        <div className="guide-meta"><Bone width="80%"/><Bone width="65%"/><Bone width="55%"/></div>
        <div className="guide-contact"><Bone height={40}/></div><div className="guide-profile-link"><Bone height={18}/></div>
      </div>
    </article>)}</div>
  </div>;
}

export function GuideDetailSkeleton() {
  return <div className="guide-detail-layout content-skeleton">
    <div className="guide-portrait"><Bone height={1000}/></div>
    <div className="guide-introduction"><Bone width="180px"/><Bone width="85%" height={53}/><Bone width="70%" height={20}/>
      <div className="guide-detail-facts"><Bone width="40%" height={40}/><Bone width="40%" height={40}/></div>
      <div className="guide-about"><Bone width="65%" height={28}/><div className="skeleton-description">{[0,1,2,3,4].map(n=><Bone key={n}/>)}</div></div>
      <div className="guide-specialties"><Bone width="60%" height={28}/><Bone height={35}/></div>
    </div>
    <aside className="guide-book"><Bone width="28px" height={28}/><Bone height={28}/><div className="skeleton-description"><Bone/><Bone/><Bone width="70%"/></div><Bone height={44}/><Bone height={44}/><Bone height={44}/></aside>
  </div>;
}

export function ServiceDetailSkeleton() {
  return <article className="svc-detail content-skeleton">
    <header className="svc-hero"><div className="wrap svc-hero-inner">
      <div className="svc-hero-top"><Bone width="140px" height={20}/><Bone width="80px"/></div>
      <div className="svc-hero-copy"><div className="svc-hero-eyebrow"><Bone width="230px"/></div>
        <Bone width="75%" height={80}/><div className="svc-hero-lead"><Bone width="65%" height={24}/></div>
        <div className="svc-hero-actions"><Bone width="190px" height={52}/><Bone width="170px" height={52}/></div>
      </div>
    </div></header>
    <div className="wrap svc-body"><section className="svc-section"><div className="svc-section-label"><Bone width="180px"/></div><div className="svc-intro-grid">
      <Bone width="85%" height={100}/><div className="skeleton-description"><Bone/><Bone/><Bone/><Bone width="75%"/></div>
    </div></section></div>
  </article>;
}
