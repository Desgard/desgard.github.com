---
layout: article
title: "Melo 隐私政策"
permalink: /melo/privacy.html
comment: false
sharing: false
license: false
show_edit_on_github: false
show_qrcode: false
---

适用于 iOS 应用 Melo（含 TestFlight 测试版）。

[中文](#zh) ｜ [English](#en) ｜ [日本語](#ja)

## 中文
{: #zh}

生效日期：2026 年 12 月 16 日

### 我们收集什么

Melo 是一款胶片风格相机，没有账号，也没有广告。为了发现崩溃、了解 App 的使用情况，Melo 使用 Google 的 Firebase Crashlytics 和 Google Analytics 收集“崩溃报告与使用统计”一节列出的信息。照片内容、文件名、照片里的位置和你的身份信息不会上传。

另外，TestFlight 测试版带有反馈功能：当你打开反馈页、发送反馈或使用“扩写”时，“测试版中的反馈功能”及之后几节列出的内容也会离开你的设备。

### 崩溃报告与使用统计

- 崩溃报告（Firebase Crashlytics）：崩溃时的调用栈和时间，App 版本、iOS 版本、机型、剩余内存和存储空间等设备状态，以及随机生成的安装标识。
- 使用统计（Google Analytics）：首次打开、启动、使用时长、页面浏览、App 更新等自动记录的事件，App 版本、iOS 版本、机型、语言，以及随机生成的应用实例标识。Google 会根据 IP 地址推断大致地区。
- 功能使用事件（Google Analytics）：你用了哪些功能、是否成功，例如拍摄（胶片、焦段、画幅、是否 RAW）、切换胶片、保存、分享和删除（张数只记区间）、相册的筛选和多选、导入 RAW，以及权限未开启、拍摄或保存失败的原因类别。事件只包含预设选项和数量区间，不含照片内容、文件名、位置或你输入的文字。
- 不收集广告标识符（IDFA）和供应商标识符（IDFV），不用于广告，也不跨 App 追踪你。

这些数据发送给 Google 处理，适用 Google 的隐私政策（[https://policies.google.com/privacy](https://policies.google.com/privacy)）。崩溃报告保留 90 天；使用统计中与标识关联的数据最长保留 14 个月。

### 相机与相册权限

相机只用于拍摄。相册权限用于保存成片、浏览 Melo 里的照片，以及导入你选择的 RAW。你可以随时在系统设置里关闭权限。

### 照片处理

照片处理全部在设备上完成，修改结果总是存为新照片。调色导入的照片时，新照片会保留原图的拍摄时间和位置等信息。相册是否同步到 iCloud 由你的系统设置决定。

### RAW 原片

用 Melo 拍摄的 RAW 原片只保存在 App 内部，不进入系统相册，也不会备份。删除 Melo 会同时永久删除这些原片。

### 测试版中的反馈功能

反馈入口**只存在于 TestFlight 测试版**。点击后，Melo 在 App 内浏览器中打开[反馈页](https://gg-photoplan.gg-photoplan-cloud.workers.dev/feedback/melo)。不使用这个功能，就不会为反馈向我们发送下列内容。

**收集哪些内容**

- 打开链接时附带：App 版本号、build 号、iOS 版本、机型标识（例如 iPhone17,1）。这些信息在打开页面时就会随网址到达服务器，发送反馈时与反馈一起保存。
- 你填写的反馈文字。
- 你主动插入的截图（最多 6 张）。图片在浏览器中压缩并去除 EXIF / GPS 信息后上传。请在发送前确认截图里没有不想提供的内容。
- 微信 ID（选填）。
- 扩写结果（如果你使用了扩写且没有移除）。

**用途与存放**

这些内容用于排查问题、改进 Melo；微信 ID 仅用于就反馈内容联系你。数据存放在作者的后台（托管于 Cloudflare），反馈内容、截图和微信 ID 只有开发者能查看。

**使用“DeepSeek 扩写”时**

点击扩写按钮后，输入框里的文字会经作者的服务器发送给第三方 DeepSeek 处理，截图和微信 ID 不会发送。即使你之后没有点“发送”，这段文字也已经发给了 DeepSeek。DeepSeek 对数据的处理与保存适用其[隐私政策](https://cdn.deepseek.com/policies/zh-CN/deepseek-privacy-policy.html)。不点扩写，也可以直接发送反馈。

**其他技术信息**

- 为防止滥用，服务器用来源 IP 地址生成加盐哈希值来限制提交和扩写频率，限频记录中不保存原始 IP，超过一天的记录会在之后清除。反馈页运行在 Cloudflare 上，Cloudflare 作为服务商也会处理访问请求中的技术信息（如 IP 地址和请求网址）。
- 尚未发送的反馈文字和微信 ID 会以草稿形式保存在你设备上的浏览器本地存储中。发送成功后正文草稿会清空，微信 ID 保留以便下次填写。

**保存期限与删除**

目前没有为已提交的反馈设定自动删除期限。如需查询或删除你提交过的内容，请通过下方邮箱联系。

**TestFlight 本身**

TestFlight 由 Apple 提供。Apple 可能按 TestFlight 的条款向开发者提供崩溃信息、使用情况，以及你通过 TestFlight 提交的反馈。

### 外部链接与本网页

App 内的作者主页、社交账号和数据来源等链接会在浏览器或对应的 App 中打开，适用对方的隐私政策。你正在阅读的这个博客网页使用 Google Analytics 统计访问情况，与 Melo App 内的统计是两回事。

### 政策更新

本政策有变化时，会更新本页内容和生效日期。

### 联系方式

邮件：[gua@desgard.com](mailto:gua@desgard.com)

## English
{: #en}

Effective December 16, 2026

### What we collect

Melo is a film-style camera with no accounts and no ads. To find crashes and understand how the app is used, Melo uses Google’s Firebase Crashlytics and Google Analytics, which collect what is listed under “Crash reports and usage statistics”. Your photos, their file names, the locations stored in them and your identity are not uploaded.

The TestFlight beta also has a feedback feature: when you open the feedback page, send feedback or use “expand”, the items listed in the feedback sections leave your device too.

### Crash reports and usage statistics

- Crash reports (Firebase Crashlytics): the stack trace and time of a crash; app version, iOS version, device model and device state such as free memory and storage; and a randomly generated installation identifier.
- Usage statistics (Google Analytics): automatically recorded events such as first open, app launch, time in use, screen views and app updates; app version, iOS version, device model and language; and a randomly generated app instance identifier. Google infers an approximate region from your IP address.
- Feature usage events (Google Analytics): which features you use and whether they work, for example taking a photo (film, focal length, aspect ratio, RAW on or off), switching film, saving, sharing and deleting (photo counts only as ranges), filtering and multi-select in the album, importing a RAW, and the category of a missing permission or a failed capture or save. These events contain only preset options and count ranges, never your photos, file names, locations or anything you type.
- No advertising identifier (IDFA) or vendor identifier (IDFV) is collected. Nothing is used for advertising or to track you across apps.

The data is sent to Google and handled under Google’s privacy policy ([https://policies.google.com/privacy](https://policies.google.com/privacy)). Crash reports are kept for 90 days; usage data tied to an identifier is kept for up to 14 months.

### Camera and photo library

The camera is used only to take photos. Photo library access is used to save your pictures, show the photos in Melo and import the RAW files you choose. You can turn either off in Settings at any time.

### Photo processing

All photo processing happens on your device, and edits are always saved as new photos. A photo developed from an imported original keeps its capture details, such as date and location. Whether your library syncs to iCloud depends on your system settings.

### RAW originals

RAW originals shot with Melo are kept only inside the app. They are not added to your photo library or backed up, and deleting Melo removes them for good.

### Feedback in the beta

The feedback entry exists **only in the TestFlight beta**. Tapping it opens a [web page](https://gg-photoplan.gg-photoplan-cloud.workers.dev/feedback/melo) (currently in Chinese) in an in-app browser. If you do not use it, none of the items below are sent to us as feedback.

**What is collected**

- Carried in the link: app version, build number, iOS version and hardware model identifier (for example iPhone17,1). These reach the server when the page opens and are stored with your feedback when you send it.
- The feedback text you write.
- Screenshots you choose to attach (up to 6). They are compressed in the browser and stripped of EXIF / GPS data before upload. Please check that they show nothing you do not want to share.
- Your WeChat ID (optional).
- The expanded version of your text, if you used “expand” and did not remove it.

**Use and storage**

This is used to investigate problems and improve Melo. The WeChat ID is used only to contact you about your feedback. The data is stored in the author's backend (hosted on Cloudflare); only the developer can view the feedback, screenshots and WeChat ID.

**When you use “DeepSeek expand”**

The text in the input box is sent through the author's server to DeepSeek, a third party, for processing. Screenshots and the WeChat ID are not sent. The text has already gone to DeepSeek even if you never press send. DeepSeek's handling and retention of it are governed by its [privacy policy](https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html). You can send feedback without using this button.

**Other technical data**

- To prevent abuse, the server limits how often feedback can be sent or expanded, using a salted hash of your IP address. The rate-limit records do not keep the raw IP, and entries older than a day are cleared afterwards. The page runs on Cloudflare, which as the service provider also processes technical request data such as IP address and URL.
- Unsent text and your WeChat ID are kept as a draft in the browser's local storage on your device. The text draft is cleared after a successful send; the WeChat ID is kept for next time.

**Retention and deletion**

No automatic deletion period is currently set for submitted feedback. To ask about or delete what you have sent, email us at the address below.

**TestFlight itself**

TestFlight is provided by Apple. Under the TestFlight terms, Apple may give the developer crash data, usage information and feedback you submit through TestFlight.

### External links and this web page

Links in the app to the author's pages, social accounts and data sources open in your browser or the matching app, under their own privacy policies. The blog page you are reading uses Google Analytics to measure visits; this is separate from the statistics in the Melo app.

### Changes

If this policy changes, this page and its effective date will be updated.

### Contact

Email: [gua@desgard.com](mailto:gua@desgard.com)

## 日本語
{: #ja}

施行日：2026年12月16日

### 収集する情報

Meloはフィルム風のカメラアプリです。アカウントも広告もありません。クラッシュの発見とアプリの利用状況の把握のため、Google の Firebase Crashlytics と Google Analytics を使い、「クラッシュレポートと利用統計」に記載の情報を収集します。写真の内容、ファイル名、写真に含まれる位置情報、あなたの身元情報はアップロードしません。

また、TestFlightベータ版にはフィードバック機能があります。フィードバックページを開くとき、送信するとき、「拡張（扩写）」を使うときには、フィードバックに関する各項目に記載の情報も端末の外に送られます。

### クラッシュレポートと利用統計

- クラッシュレポート（Firebase Crashlytics）：クラッシュ時のスタックトレースと日時、アプリのバージョン、iOSのバージョン、機種、空きメモリや空き容量などの端末の状態、ランダムに生成されるインストール識別子。
- 利用統計（Google Analytics）：初回起動、起動、利用時間、画面の表示、アプリの更新など自動で記録されるイベント、アプリのバージョン、iOSのバージョン、機種、言語、ランダムに生成されるアプリインスタンス識別子。GoogleはIPアドレスからおおよその地域を推定します。
- 機能の利用イベント（Google Analytics）：どの機能を使ったか、成功したかどうか。たとえば撮影（フィルム、焦点距離、アスペクト比、RAWの有無）、フィルムの切り替え、保存・共有・削除（枚数は範囲のみ）、アルバムの絞り込みと複数選択、RAWの読み込み、権限がないことや撮影・保存の失敗の種類。イベントに含まれるのはあらかじめ決められた選択肢と枚数の範囲だけで、写真の内容、ファイル名、位置情報、入力した文字は含みません。
- 広告識別子（IDFA）とベンダー識別子（IDFV）は収集しません。広告やアプリ間のトラッキングには使いません。

これらのデータは Google に送られ、Google のプライバシーポリシー（[https://policies.google.com/privacy](https://policies.google.com/privacy)）に従って処理されます。クラッシュレポートは90日間、識別子に紐づく利用データは最長14か月保存されます。

### カメラと写真ライブラリ

カメラは撮影にのみ使います。写真ライブラリへのアクセスは、写真の保存、Melo内の写真の表示、選んだRAWの読み込みに使います。権限は「設定」でいつでも変更できます。

### 写真の処理

処理はすべて端末内で行い、編集結果は必ず新しい写真として保存します。読み込んだ写真を現像すると、新しい写真には撮影日時や位置情報などが引き継がれます。iCloudに同期するかどうかはシステム設定によります。

### RAWの原版

Meloで撮影したRAWの原版はアプリ内にのみ保存します。写真ライブラリには追加されず、バックアップもされません。Meloを削除すると原版も完全に削除されます。

### ベータ版のフィードバック機能

フィードバックの入り口は **TestFlightベータ版にのみ**あります。タップすると、アプリ内ブラウザで[フィードバックページ](https://gg-photoplan.gg-photoplan-cloud.workers.dev/feedback/melo)（現在は中国語）が開きます。この機能を使わなければ、以下の情報がフィードバックとして当方に送られることはありません。

**収集する内容**

- リンクに含まれる情報：アプリのバージョン、ビルド番号、iOSのバージョン、機種識別子（例：iPhone17,1）。ページを開いた時点でサーバーに届き、送信するとフィードバックと一緒に保存されます。
- 入力したフィードバックの本文。
- 自分で添付したスクリーンショット（最大6枚）。ブラウザで圧縮し、EXIF / GPS情報を取り除いてからアップロードします。送りたくない内容が写っていないかご確認ください。
- WeChat ID（任意）。
- 「拡張」を使い、削除しなかった場合はその拡張結果。

**利用目的と保存先**

不具合の調査とMeloの改善に使います。WeChat IDは、フィードバックの内容についてご連絡するためにのみ使います。データは作者のバックエンド（Cloudflare上）に保存され、本文、スクリーンショット、WeChat IDを閲覧できるのは開発者のみです。

**「DeepSeek扩写」（拡張）を使う場合**

入力欄の文章は、作者のサーバーを経由して第三者のDeepSeekに送られ、処理されます。スクリーンショットとWeChat IDは送りません。その後「送信」を押さなくても、文章はすでにDeepSeekに送られています。DeepSeekでの取り扱いと保存には同社の[プライバシーポリシー](https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html)が適用されます。このボタンを使わずに送信することもできます。

**その他の技術情報**

- 不正利用を防ぐため、IPアドレスのソルト付きハッシュを使って送信と拡張の回数を制限します。この記録には元のIPアドレスを残さず、1日を過ぎたものは後で削除されます。ページはCloudflare上で動作しており、Cloudflareもサービス提供者としてIPアドレスやURLなどのリクエスト情報を処理します。
- 未送信の本文とWeChat IDは、下書きとして端末のブラウザのローカルストレージに保存されます。送信に成功すると本文の下書きは消去され、WeChat IDは次回のために残ります。

**保存期間と削除**

送信されたフィードバックの自動削除の期限は、現時点では定めていません。送信内容の確認や削除をご希望の場合は、下記のメールアドレスまでご連絡ください。

**TestFlight自体について**

TestFlightはAppleが提供するサービスです。Appleは、TestFlightの規約に基づき、クラッシュ情報、利用状況、TestFlight経由で送信されたフィードバックを開発者に提供することがあります。

### 外部リンクとこのWebページ

アプリ内の作者ページ、SNS、データの出典などのリンクはブラウザや対応するアプリで開き、それぞれのプライバシーポリシーが適用されます。いまご覧のブログページはアクセス解析にGoogle Analyticsを使用しています。これはMeloアプリ内の統計とは別のものです。

### 変更について

本ポリシーを変更した場合は、このページと施行日を更新します。

### お問い合わせ

メール：[gua@desgard.com](mailto:gua@desgard.com)
