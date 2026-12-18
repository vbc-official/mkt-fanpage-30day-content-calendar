<#
.SYNOPSIS
PowerShell runner for standalone skill repository mkt-fanpage-30day-content-calendar.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/mkt-fanpage-30day-content-calendar'
)

$ErrorActionPreference = 'Stop'
$SkillId = '161'
$SkillSlug = 'mkt-fanpage-30day-content-calendar'
$RepoUrl = 'https://github.com/vbc-official/mkt-fanpage-30day-content-calendar.git'

$RequiredInputs = @(
    @{ Field = 'Ngành hàng & Mục tiêu tháng'; Detail = 'Sản phẩm trọng tâm tháng này, chương trình khuyến mãi, sự kiện/ngày lễ đặc biệt trong tháng.' },
    @{ Field = 'Kênh triển khai & Tần suất'; Detail = 'Các kênh sử dụng (Fanpage, TikTok, IG, Zalo) và số bài/tuần mong muốn (ví dụ: 4-7 bài/tuần).' },
    @{ Field = 'Chân dung khách hàng & Insight'; Detail = 'Vấn đề khách hàng quan tâm nhất và khung giờ online phổ biến.' },
    @{ Field = 'Nguồn lực sản xuất'; Detail = 'Khả năng chụp ảnh, quay video ngắn hay chỉ thiết kế đồ họa tĩnh.' }
)
$Checklist = @(
    'Bảng định nghĩa 4 Content Pillars và Tỷ lệ phân bổ theo phễu TOFU/MOFU/BOFU.',
    'Bảng Content Calendar 30 ngày đầy đủ các cột: Ngày, Kênh, Trụ cột, Định dạng, Hook/Chủ đề, Ý tưởng Visual, CTA.',
    'Hướng dẫn tái sử dụng (Repurpose) từ 1 ý tưởng gốc ra 3 định dạng đa kênh.',
    'Bộ chỉ số KPI đánh giá hiệu quả nội dung theo từng tuần.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Lập Lịch nội dung Fanpage và đa kênh 30 ngày theo phễu'
            Category = 'SEO, Nội dung, Social & Thương hiệu'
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
