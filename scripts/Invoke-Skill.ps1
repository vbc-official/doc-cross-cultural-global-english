<#
.SYNOPSIS
PowerShell runner for standalone skill repository doc-cross-cultural-global-english.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal', 'Playbook')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/doc-cross-cultural-global-english'
)

$ErrorActionPreference = 'Stop'
$SkillId = '420'
$SkillSlug = 'doc-cross-cultural-global-english'
$RepoUrl = 'https://github.com/vbc-official/doc-cross-cultural-global-english.git'

$RequiredInputs = @(
    @{ Field = 'Source Content'; Detail = 'Draft document, UI copy, email, or announcement to adapt for global readers.' },
    @{ Field = 'Target Regions / Languages'; Detail = 'Key regions or whether the text will undergo translation/localization.' },
    @{ Field = 'Terminology Glossary'; Detail = 'Approved product/domain terms that must stay consistent.' },
    @{ Field = 'Formatting Context'; Detail = 'Channel (Slack, email, help docs, UI) and any character limits.' }
)
$Checklist = @(
    'Adapted Global English text free of idioms, slang, and regional metaphors.',
    'All dates, times, currencies, and units standardized and unambiguous.',
    'Consistent terminology enforced across the entire document.',
    'Phrasal verbs and double negatives simplified for clarity and translation readiness.'
)

$WorkflowSteps = @(
    @{ Step = 'Strip Idioms, Slang, and Regional Metaphors'; Actions = @('Replace culturally bound idioms (''hit it out of the park'', ''ballpark figure'', ''boil the ocean'', ''table this'') with direct literal equivalents (''exceed target'', ''rough estimate'', ''postpone'').', 'Remove regional pop-culture references, puns, and sarcastic humor that can be misread.') },
    @{ Step = 'Standardize Dates, Times, Currencies, and Units'; Actions = @('Convert ambiguous dates (`03/04/26`) to ISO (`2026-03-04`) or spelled-out month (`March 4, 2026`).', 'Attach explicit timezones (`14:00 UTC` / `9:00 AM ET`) and currency codes (`USD $50`, `EUR 50`) everywhere.') },
    @{ Step = 'Simplify Phrasal Verbs and Complex Negatives'; Actions = @('Swap ambiguous phrasal verbs (''put off'', ''call off'', ''run into'') for single-word verbs (''delay'', ''cancel'', ''encounter'').', 'Rewrite double negatives (''not uncommon'', ''cannot fail to'') into direct positive statements.') },
    @{ Step = 'Enforce One-Term-One-Concept Consistency'; Actions = @('Pick one canonical term for each feature or action (e.g., always ''Workspace'', never alternating with ''Organization'' or ''Account'').', 'Spell out acronyms on first use and avoid Latin abbreviations (`e.g.`, `i.e.`, `etc.`) in UI/user-facing text (''for example'', ''that is'').') },
    @{ Step = 'Check Localization Readiness'; Actions = @('Avoid concatenated sentence fragments that assume English word order.', 'Flag any remaining text that may expand 30-40% in length when translated (for UI buttons/labels).') }
)
$Rules = @(
    'Date Standard: Always use `YYYY-MM-DD` or `Month DD, YYYY` (never `MM/DD/YY` or `DD/MM/YY`).',
    'Time Standard: Always include timezone (`15:00 UTC`) or 24-hour/AM-PM clarity.',
    'Idiom-Free Check: If a non-native speaker cannot understand a phrase by looking up each word literally, rewrite it.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Writing Clear Global English for Distributed International Teams'
            Category = 'Technical & Business Writing'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Playbook' {
        Write-Output "Playbook for $SkillSlug ($SkillId)"
        for ($i = 0; $i -lt $WorkflowSteps.Count; $i++) {
            Write-Output ("{0}. {1}" -f ($i + 1), $WorkflowSteps[$i].Step)
            foreach ($act in $WorkflowSteps[$i].Actions) { Write-Output "   - $act" }
        }
        Write-Output "Rules:"
        foreach ($r in $Rules) { Write-Output "  * $r" }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
