export function Copy({text}:{text:string}) {
  const tokens=text.split(/(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/g);
  return <>{tokens.map((part,i)=>{
    const link=/^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
    if(link) return <a key={i} href={link[2]}>{link[1]}</a>;
    return part.startsWith('**')&&part.endsWith('**')?<strong key={i}>{part.slice(2,-2)}</strong>:part;
  })}</>;
}
