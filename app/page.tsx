'use client';
import { useState } from "react";

export default function Home() {
  const [gene_target, setGeneTarget] = useState("");
  const [organism_species, setOrganismSpecies] = useState("");
  const [pam_sequence, setPamSequence] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const accentColor = "hsl(145, 60%, 50%)";

  async function handleGenerate(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setOutput("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ gene_target, organism_species, pam_sequence }),
      });
      const data = await res.json();
      setOutput(data.result || data.error || "No response");
    } catch (e: any) {
      setOutput("Error: " + e.message);
    }
    setLoading(false);
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white flex flex-col">
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-16">
        <div className="w-full max-w-2xl">
          <h1 className="text-3xl font-bold mb-2">AI CRISPR gRNA Designer</h1>
          <p className="text-gray-400 mb-8">Design optimized guide RNAs for CRISPR-Cas gene editing experiments.</p>
          <form onSubmit={handleGenerate} className="space-y-4">
            <div>
              <label className="block text-sm text-gray-400 mb-1">Target Gene / Genomic Region</label>
              <input value={gene_target} onChange={e => setGeneTarget(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white placeholder-gray-500 focus:outline-none focus:border-green-400" placeholder="e.g., BRCA1, TP53, EGFR exon 21, chr12:25398284-25398400" />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Organism / Species</label>
              <select value={organism_species} onChange={e => setOrganismSpecies(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white focus:outline-none focus:border-green-400">
                <option value="">Select species...</option>
                <option value="Homo sapiens">Homo sapiens (Human)</option>
                <option value="Mus musculus">Mus musculus (Mouse)</option>
                <option value="Rattus norvegicus">Rattus norvegicus (Rat)</option>
                <option value="Danio rerio">Danio rerio (Zebrafish)</option>
                <option value="Drosophila melanogaster">Drosophila melanogaster (Fruit Fly)</option>
                <option value="Caenorhabditis elegans">Caenorhabditis elegans (C. elegans)</option>
                <option value="Arabidopsis thaliana">Arabidopsis thaliana (Plant)</option>
                <option value="Saccharomyces cerevisiae">Saccharomyces cerevisiae (Yeast)</option>
                <option value="E. coli">E. coli (Bacteria)</option>
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">PAM Sequence Required</label>
              <select value={pam_sequence} onChange={e => setPamSequence(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white focus:outline-none focus:border-green-400">
                <option value="">Select PAM...</option>
                <option value="NGG">NGG (SpCas9 - Streptococcus pyogenes)</option>
                <option value="NNGRRT">NNGRRT (SaCas9 - S. aureus)</option>
                <option value="NNNCRAAY">NNNCRAAY (AsCas12a - Acidaminococcus)</option>
                <option value="TTTN">TTTN (LbCas12a - Lachnospiraceae)</option>
                <option value="NGAN">NGAN / NGNG (eSpCas9 variants)</option>
                <option value="NGCG">NGCG (Cas9-EQR)</option>
                <option value="custom">Custom PAM sequence</option>
              </select>
            </div>
            <button type="submit" disabled={loading} className="w-full py-3 rounded-lg font-semibold text-white transition-opacity disabled:opacity-50" style={{ backgroundColor: accentColor }}>
              {loading ? "Designing gRNA..." : "Design CRISPR gRNA"}
            </button>
          </form>
          {output && (
            <div className="mt-6 p-4 bg-gray-800 border border-gray-700 rounded-lg">
              <pre className="whitespace-pre-wrap text-sm text-gray-200">{output}</pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}