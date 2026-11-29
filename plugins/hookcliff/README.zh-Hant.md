# Hook & Cliff：AI 短劇製作人技能

免費的 AI 短劇製作人技能（版本 2026.48.1），搭配你已經在用的影片工具：依本週資料選賽道、寫出鎖定角色的劇集聖經、排好每集都有懸念的季大綱、為你的工具寫好分鏡，並在生成前算好每集成本。它不生成任何影片、圖片或聲音，影片由你自己的工具與點數生成。

## 安裝

**Claude Code（外掛，含即時資料連接器）：**

```
/plugin marketplace add likw99/agent-skills
/plugin install hookcliff@likw99-skills
```

**支援技能的代理（Claude Code、Codex、Cursor 等）：**

```
npx skills add likw99/agent-skills --skill hookcliff-zh
```

**Claude App：** 從 https://www.hookandcliff.com/skill/zh?utm_source=github 下載 zip，在設定 → 功能 → 技能上傳。

然後說「幫我規劃一部 AI 短劇」。

## 即時資料（選用）

在 Claude 的設定 → 連接器新增自訂連接器 `https://www.hookandcliff.com/api/app/mcp`，即可取得本週賽道、故事梗概檢查、價格，以及（Creator 方案）跨對話保存的劇集與連戲。說明：https://www.hookandcliff.com/connector
