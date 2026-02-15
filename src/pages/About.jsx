import IMG from '../data/images';

export default function About() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1 className="page-hero__title">Մեր մասին</h1>
          <p className="page-hero__subtitle">
            Առողջ ապրելակերպի եւ թվային տեխնոլոգիաների սերտաճումը
          </p>
        </div>
      </section>

      <section className="page-section">
        <div className="container prose">
          <div className="about-image-block">
            <img src={IMG.aboutSports} alt="Սպորտ եւ մարզումներ" className="about-image" />
          </div>
          <h2 className="section-title">Ներածություն</h2>
          <p>
            Առողջ ապրելակերպը համարվում է կյանքի որակի եւ բարեկեցության հիմնական
            պայմաններից մեկը, որն ուղղակիորեն ազդում է մարդու առողջության վրա եւ
            նպաստում քրոնիկ հիվանդությունների կանխարգելմանը։ Տեխնոլոգիաների զարգացումը
            ստեղծել է նոր հնարավորություններ՝ վեբ եւ բջջային հավելվածների միջոցով
            առողջ սովորությունները խթանելու եւ վերահսկելու համար։
          </p>
        </div>
      </section>

      <section className="page-section page-section--alt">
        <div className="container prose">
          <div className="about-image-block">
            <img src={IMG.aboutFood} alt="Առողջ սնունդ" className="about-image" />
          </div>
          <h2 className="section-title">Թվային պլատֆորմների դերը</h2>
          <p>
            Առողջ ապրելակերպի ձեւավորումը հիմնված է ֆիզիկական, հոգեբանական եւ
            սոցիալական գործոնների փոխազդեցության վրա։ Թվային տեխնոլոգիաները զգալի
            դեր ունեն այս գործընթացում՝ հնարավորություն տալով օգտատերերին իրականացնել
            սեփական սովորությունների շարունակական մոնիթորինգ։ Վեբ հավելվածների
            միջոցով իրականացվող անհատականացված մոտեցումը, տվյալների պատմության
            պահպանումը եւ առաջընթացի տեսանելի գնահատումը նպաստում են ինքնակարգավորման
            բարձրացմանը։
          </p>
        </div>
      </section>

      <section className="page-section">
        <div className="container prose">
          <div className="about-image-block">
            <img src={IMG.aboutSleep} alt="Առողջ քուն" className="about-image" />
          </div>
          <h2 className="section-title">React.js եւ մոդուլային կառուցվածք</h2>
          <p>
            React.js գրադարանի վիճակի կառավարման գործիքները հնարավորություն են
            տալիս արդյունավետորեն սինխրոնացնել օգտատիրոջ տվյալները զննարկիչի
            տեղային պահոցների (LocalStorage) հետ։ Սա ապահովում է տվյալների անխափան
            հասանելիություն նույնիսկ առանց սերվերային հարցումների եւ համացանցային
            կապի՝ բարձրացնելով հավելվածի ինքնավարությունն ու արագագործությունը։
          </p>
          <ul className="about-list">
            <li>Մարզումների կառավարում — վարժությունների ընտրություն եւ առաջընթացի ամփոփում</li>
            <li>Սննդակարգի մոնիթորինգ — կալորիականության հաշվարկ եւ առաջարկություններ</li>
            <li>Առողջական սովորություններ — քայլեր, քնի ռեժիմ, հիդրացիա</li>
            <li>Տվյալների վիզուալիզացիա — գրաֆիկներ եւ աղյուսակներ</li>
          </ul>
        </div>
      </section>

      <section className="page-section page-section--alt">
        <div className="container prose">
          <div className="about-image-block">
            <img src={IMG.aboutTraining} alt="Մարզումներ" className="about-image" />
          </div>
          <h2 className="section-title">Եզրակացություն</h2>
          <p>
            Առողջ ապրելակերպի եւ թվային տեխնոլոգիաների սերտաճումը ստեղծում է
            վերահսկելի եւ մոտիվացնող միջավայր։ React.js-ի վրա հիմնված լուծումներն
            օպտիմալ են նմանատիպ հարթակների համար՝ շնորհիվ իրենց ճկունության եւ
            արագագործության։ Թվային հարթակները դիտարկվում են որպես առողջության
            պահպանման օժանդակ համակարգեր։
          </p>
        </div>
      </section>
    </>
  );
}
