export function Brand({footer=false}:{footer?:boolean}) {
 return <a href="#home" className={footer?"brand brand-large":"brand"} aria-label="Ironform Fitness home">
 <span className="brand-mark" aria-hidden="true"/><span>IRONFORM<small>FITNESS</small></span>
 </a>;
}
