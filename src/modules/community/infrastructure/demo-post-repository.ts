import type { CommunityPost } from "../domain/post";
import type { PostRepository } from "../application/post-repository";
const KEY="m4f.demo.community.posts";
const seeds:CommunityPost[]=[
{id:"gold-lane-pressure",authorId:"demo-kairo",body:"إمتى تختار تلعب حول الـ Gold Lane؟ الموضوع مش مجرد إن الـ Gold Lane هو مصدر الـ damage الأساسي. محتاجين نبص على الـ wave state، ومكان الـ Jungler، وهل عندنا فرصة نكسب الـ Turtle ولا لأ. إيه العلامات اللي بتخليكم تغيّروا أولوياتكم؟",type:"analysis",mediaUrl:null,createdAt:"2026-12-12T14:00:00.000Z",comments:[{id:"c1",authorId:"demo-nero",body:"لما يكون عندنا prio في الـ mid والـ roam يقدر يتحرك من غير ما نخسر tower pressure.",createdAt:"2026-12-12T14:30:00.000Z"}],reactions:["demo-nero","demo-m7md"]},
{id:"teamfight-setup",authorId:"demo-m7md",body:"لقطة من ماتش امبارح. لاحظوا إزاي استنينا الـ enemy engage الأول قبل ما نستخدم الـ CC. ساعات أحسن initiation هو إنك متبدأش.",type:"discussion",mediaUrl:"https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1200&q=85",createdAt:"2026-12-12T12:00:00.000Z",comments:[],reactions:["demo-kairo","demo-nero","demo-sara"]},
{id:"roam-rotation",authorId:"demo-nero",body:"٣ حاجات براجعهم قبل أي rotation كـ Roam: حالة الـ mid wave، مكان الـ enemy jungler، والـ lane اللي عنده فرصة حقيقية يكسب trade. الحركة الكتير مش معناها impact أكتر.",type:"guide",mediaUrl:null,createdAt:"2026-12-12T09:00:00.000Z",comments:[],reactions:["demo-kairo"]}
];
export class DemoPostRepository implements PostRepository {
 async list():Promise<CommunityPost[]>{if(typeof window==="undefined")return seeds;const raw=window.localStorage.getItem(KEY);if(!raw){window.localStorage.setItem(KEY,JSON.stringify(seeds));return seeds}try{const value=JSON.parse(raw);return Array.isArray(value)?value:seeds}catch{return seeds}}
 async saveAll(posts:CommunityPost[]):Promise<void>{if(typeof window!=="undefined")window.localStorage.setItem(KEY,JSON.stringify(posts))}
}
