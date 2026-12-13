export type PublicRelease = {version:string;tag:string;channel:string;sourceCommit:string;publishedAt:string;url:string;checksums:string;assets:{target:string;name:string;sha256:string;size:number;signing:string;url:string}[]}
export const publicReleases: PublicRelease[] = []
