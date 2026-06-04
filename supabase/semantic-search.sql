create extension if not exists vector;

create table if not exists proofpath_jobs (
  id text primary key,
  title text not null,
  company text not null,
  description text not null,
  tags text[] not null default '{}',
  trust_score integer not null,
  jd_clarity_score integer not null,
  student_fit_score integer not null,
  ghost_job_risk text not null,
  exploitation_risk text not null,
  internship_value_label text not null,
  embedding vector(1536) not null
);

create table if not exists proofpath_candidates (
  id text primary key,
  anonymous_name text not null,
  proof_path_score integer not null,
  proven_skills text[] not null default '{}',
  strongest_proof text not null,
  workstyle_dna text not null,
  best_fit_roles text[] not null default '{}',
  summary text not null,
  embedding vector(1536) not null
);

create table if not exists proofpath_knowledge_chunks (
  id text primary key,
  title text not null,
  category text not null,
  content text not null,
  tags text[] not null default '{}',
  embedding vector(1536) not null
);

create or replace function match_jobs(
  query_embedding vector(1536),
  match_count int default 8,
  similarity_threshold double precision default 0.3
)
returns table (
  id text,
  title text,
  company text,
  description text,
  tags text[],
  trust_score integer,
  jd_clarity_score integer,
  student_fit_score integer,
  ghost_job_risk text,
  exploitation_risk text,
  internship_value_label text,
  semantic_match_score double precision
)
language sql
stable
as $$
  select
    proofpath_jobs.id,
    proofpath_jobs.title,
    proofpath_jobs.company,
    proofpath_jobs.description,
    proofpath_jobs.tags,
    proofpath_jobs.trust_score,
    proofpath_jobs.jd_clarity_score,
    proofpath_jobs.student_fit_score,
    proofpath_jobs.ghost_job_risk,
    proofpath_jobs.exploitation_risk,
    proofpath_jobs.internship_value_label,
    1 - (proofpath_jobs.embedding <=> query_embedding) as semantic_match_score
  from proofpath_jobs
  where 1 - (proofpath_jobs.embedding <=> query_embedding) >= similarity_threshold
  order by proofpath_jobs.embedding <=> query_embedding
  limit match_count;
$$;

create or replace function match_candidates(
  query_embedding vector(1536),
  match_count int default 6,
  similarity_threshold double precision default 0.3
)
returns table (
  id text,
  anonymous_name text,
  proof_path_score integer,
  proven_skills text[],
  strongest_proof text,
  workstyle_dna text,
  best_fit_roles text[],
  summary text,
  semantic_match_score double precision
)
language sql
stable
as $$
  select
    proofpath_candidates.id,
    proofpath_candidates.anonymous_name,
    proofpath_candidates.proof_path_score,
    proofpath_candidates.proven_skills,
    proofpath_candidates.strongest_proof,
    proofpath_candidates.workstyle_dna,
    proofpath_candidates.best_fit_roles,
    proofpath_candidates.summary,
    1 - (proofpath_candidates.embedding <=> query_embedding) as semantic_match_score
  from proofpath_candidates
  where 1 - (proofpath_candidates.embedding <=> query_embedding) >= similarity_threshold
  order by proofpath_candidates.embedding <=> query_embedding
  limit match_count;
$$;

create or replace function match_knowledge_chunks(
  query_embedding vector(1536),
  match_count int default 10,
  similarity_threshold double precision default 0.3
)
returns table (
  id text,
  title text,
  category text,
  content text,
  tags text[],
  matched_content_snippet text,
  semantic_match_score double precision
)
language sql
stable
as $$
  select
    proofpath_knowledge_chunks.id,
    proofpath_knowledge_chunks.title,
    proofpath_knowledge_chunks.category,
    proofpath_knowledge_chunks.content,
    proofpath_knowledge_chunks.tags,
    left(proofpath_knowledge_chunks.content, 220) as matched_content_snippet,
    1 - (proofpath_knowledge_chunks.embedding <=> query_embedding) as semantic_match_score
  from proofpath_knowledge_chunks
  where 1 - (proofpath_knowledge_chunks.embedding <=> query_embedding) >= similarity_threshold
  order by proofpath_knowledge_chunks.embedding <=> query_embedding
  limit match_count;
$$;
