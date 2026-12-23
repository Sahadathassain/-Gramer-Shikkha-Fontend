import { Link } from "react-router-dom";
import { api } from "../lib/api.js";
import { className } from "../lib/format.js";
import { useAction, useApi } from "../lib/hooks.js";
import { Summary } from "../ui/Summary.jsx";
import { ConfirmButton, Failed, Input, Loaded, Note, Page, Section } from "../ui/kit.jsx";

const refresh = ["/api/parents/children"];
export default function Parent() {
  const children = useApi("/api/parents/children", { personal: true });
  const link = useAction((code) => api("/api/parents/link", { method: "POST", body: { code } }), { refresh });
  const unlink = useAction((id) => api(`/api/parents/links/${id}`, { method: "DELETE" }), { refresh });
  return (
    <Page title="সন্তানের পড়াশোনা" narrow>
      <Loaded query={children}>
        {(list) => list.map((c) => (
          <Section key={c.linkId} title={c.student.name} action={<ConfirmButton question={`${c.student.name}কে তালিকা থেকে বাদ দেবেন?`} onConfirm={() => unlink.mutate(c.linkId)}>বাদ দিন</ConfirmButton>}>
            {c.student.classLevel && <p className="-mt-3 mb-3 text-soft">{className(c.student.classLevel)}</p>}
            <Summary data={c.summary} name={c.student.name} />
          </Section>
        ))}
      </Loaded>
      <Failed of={unlink} />
      <Section title={children.data?.data.length ? "আরেকজনকে যোগ করুন" : "সন্তানকে যোগ করুন"}>
        <form className="sheet space-y-4 p-5" onSubmit={(e) => { e.preventDefault(); const form = e.currentTarget; link.mutate(new FormData(form).get("code"), { onSuccess: () => form.reset() }); }}>
          <ol className="list-[bengali] space-y-1 pl-6"><li>সন্তানের ফোনে “আমি” পাতা খুলুন।</li><li>“কোড তৈরি করুন” চাপুন।</li><li>কোডটি এখানে লিখুন।</li></ol>
          <Input label="৮ অক্ষরের কোড" name="code" required autoComplete="off" autoCapitalize="characters" maxLength={12} style={{ fontSize: "1.4rem", letterSpacing: "0.15em" }} />
          <Failed of={link} />{link.isSuccess && <Note tone="good">{link.data.data.name} যোগ হয়েছে।</Note>}
          <button className="btn" disabled={link.isPending}>যোগ করুন</button>
        </form>
      </Section>
      <p className="mt-8 flex flex-wrap gap-x-6"><Link className="link" to="/scholarships">বৃত্তি দেখুন</Link><Link className="link" to="/centers">কাছের শিক্ষা কেন্দ্র</Link></p>
    </Page>
  );
}
