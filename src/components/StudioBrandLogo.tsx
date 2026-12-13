const BASE_URL = import.meta.env.BASE_URL

export function StudioBrandLogo(){
 return <span className="studio-brand-lockup" aria-hidden="true"><img className="studio-brand-light" src={BASE_URL+'brand/agenium-studio-logo-light.svg'} alt="" width="1060" height="248"/><img className="studio-brand-dark" src={BASE_URL+'brand/agenium-studio-logo-dark.svg'} alt="" width="1060" height="248"/></span>
}
