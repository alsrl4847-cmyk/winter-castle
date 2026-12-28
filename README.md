# winter-castle

눈 내리는 크리스마스 밤의 픽셀아트 성이 대화 뒤에서 움직이는 Claude Code 테마입니다.
12초짜리 영상을 벡터(SVG)로 다시 그린 배경과 밤하늘색 다크 테마로 이루어져 있습니다.
Claude 데스크톱과 모바일 앱에서 보이며, 터미널과 에디터에서는 그려지지 않습니다.

## 설치

터미널 세션의 프롬프트에서:

```
/plugin install winter-castle --marketplace alsrl4847-cmyk/winter-castle
```

`Add marketplace?`에 `y`로 답한 뒤 설치 범위(scope)를 고릅니다.

셸에서:

```
claude plugin install winter-castle --marketplace alsrl4847-cmyk/winter-castle
```

데스크톱 앱에서: 입력창 옆 **+** → **Plugins** → **Add marketplace**에 `alsrl4847-cmyk/winter-castle` 입력 → **Add plugin**

비공개 저장소이므로 설치하는 컴퓨터에 이 저장소를 읽을 수 있는 GitHub 인증
(SSH 키, 또는 `gh auth login` 후 `gh auth setup-git`)이 있어야 합니다.

## 조절

배경의 선명도와 밝기는 `hooks/register.tsx`의 `glass`에서 바꿉니다.
`blur`는 흐림, `opacity`는 어두운 막의 진하기입니다.
