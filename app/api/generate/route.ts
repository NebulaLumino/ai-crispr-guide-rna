import { NextRequest, NextResponse } from 'next/server';
let _clientPromise: Promise<any> | null = null;
async function getClient() {
  if (!_clientPromise) {
    _clientPromise = (async () => {
      const { default: OpenAI } = await import('openai');
      return new OpenAI({ apiKey: process.env.OPENAI_API_KEY, baseURL: 'https://api.deepseek.com/v1' });
    })();
  }
  return _clientPromise;
}
export async function POST(req: NextRequest) {
  try {
    const { gene_target, organism_species, pam_sequence } = await req.json();
    const client = await getClient();
    const completion = await client.chat.completions.create({
      model: 'deepseek-chat',
      messages: [{ role: 'user', content: `You are an expert CRISPR gene editing scientist. Design optimal guide RNAs (gRNAs) for the following CRISPR-Cas experiment.

Target Gene / Genomic Region: ${gene_target}
Organism / Species: ${organism_species}
PAM Sequence Required: ${pam_sequence}

Please provide:
1. Top 3-5 recommended 20nt guide RNA sequences with genomic coordinates
2. For each gRNA: on-target efficiency score (Doench 2014/2016 or Azimuth algorithm), off-target sites identified, specificity rank
3. Recommended pairing (if using paired nickases for reduced off-targets)
4. Cloning strategy (PAM orientation, restriction sites, oligo design for BbsI/BsmBI digestion-ligation)
5. Expected mutant allele types (NHEJ knockout vs HDR knock-in preferences)
6. Experimental validation recommendations (T7E1 assay, Sanger sequencing, ICE analysis)
7. Potential issues: seed region mismatches, microhomologies, SNPs near cut site

Use current CRISPR design best practices and cite relevant algorithms and databases (e.g., CRISPOR, Benchling, RGEN tools).` }],
    });
    return NextResponse.json({ result: completion.choices[0].message.content });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}