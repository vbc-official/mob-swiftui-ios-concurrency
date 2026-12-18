<#
.SYNOPSIS
PowerShell runner for standalone skill repository mob-swiftui-ios-concurrency.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/mob-swiftui-ios-concurrency'
)

$ErrorActionPreference = 'Stop'
$SkillId = '078'
$SkillSlug = 'mob-swiftui-ios-concurrency'
$RepoUrl = 'https://github.com/vbc-official/mob-swiftui-ios-concurrency.git'

$RequiredInputs = @(
    @{ Field = 'Minimum iOS Target'; Detail = 'Minimum iOS deployment target (e.g., iOS 16 or iOS 17+) and Swift language mode.' },
    @{ Field = 'Data & Networking Layer'; Detail = 'URLSession endpoints, Codable models, and SwiftData or Core Data needs.' },
    @{ Field = 'Navigation Architecture'; Detail = 'NavigationStack path model, sheets, and tab-based coordinator requirements.' },
    @{ Field = 'Concurrency Constraints'; Detail = 'Strict concurrency checking level (minimal, targeted, or complete).' }
)
$Checklist = @(
    '@MainActor @Observable view models with explicit ViewState handling.',
    'Actor-isolated networking and persistence services with cancellation support.',
    'Typed NavigationStack routing and .task(id:) lifecycle bindings.',
    'Zero Swift 6 strict concurrency warnings and passing XCTest/Swift Testing suite.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Native iOS Development with SwiftUI and Structured Concurrency'
            Category = 'Mobile, Desktop & Extensions'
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
