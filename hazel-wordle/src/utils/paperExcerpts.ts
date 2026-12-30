import { WORDS_PER_CHAPTER, getSelectedPaperWords } from '../data/paperWords';
import { REPUBLIC_CHAPTER_EXCERPTS } from '../data/republicPapers';
import { getWordsForPaper } from '../data/discoveries';
import { redactKeywords } from './spoilers';

/**
 * Four study-note paragraphs per chapter (20 per paper).
 * Each paragraph is a longer original-context block for Science Shelf,
 * written for one keyword and grounded in the source paper’s claims —
 * never the short success-popup sentence, and never invented methods.
 */

export const PAPER_CHAPTER_EXCERPTS: Record<string, string[][]> = {
  'paper-narrative-truth': [
    [
      'Dahlstrom opens by distinguishing scientific truth from narrative truth. A laboratory claim is judged by how faithfully it represents a general pattern in the outside world. A story is judged by whether it coheres with lived experience. Confusing those standards is how accurate findings can lose a public argument to a well-told falsehood.',
      'A single story about one family can outweigh a representative survey in readers’ judgements, even when the survey is more informative about prevalence. Narrative does not need to be false to distort: it selects, compresses, and personalises until the atypical case feels like the rule.',
      'Vivid myths persist because retelling them strengthens the associations a correction hoped to loosen. Restating an inaccurate picture inside a memorable account can deepen belief rather than dissolve it. Dahlstrom treats that persistence as a communication problem, not only a knowledge deficit.',
      'Accurate facts still need a surrounding account before anyone knows how to use them. Supplying numbers without a usable frame leaves audiences free to attach the numbers to whichever story arrives first. Evidence alone is necessary; it is rarely sufficient for public sense-making.',
    ],
    [
      'Narrative plots supply causal connective tissue that raw findings often lack. They tell an audience not merely what happened but why one event followed from another. That connective work is rhetorical as well as cognitive, and it is hard to replace with a methods paragraph.',
      'Drama raises attention to a finding while simultaneously inflating readers’ sense of how common the depicted case actually is. The same device that holds the eye can warp base rates. Science communicators inherit both effects whenever they borrow story craft.',
      'Giving narrative voice to an affected community can shift perceived authority away from the institutional communicator. Who gets to speak becomes part of what feels true. Voice is therefore a design choice in science communication, not only a stylistic flourish.',
      'Narratives often work by putting abstract risk into a concrete scene a reader can picture. Dahlstrom’s review treats that concreteness as part of why stories feel meaningful — and why they can outweigh dry summaries even when the summary is more representative.',
    ],
    [
      'Calling a false claim viral characterises its diffusion rate while explaining nothing about why audiences judged it worth sharing. Speed of spread is not the same as mechanism of belief. Dahlstrom keeps those questions separate so corrections can target the right failure.',
      'Dahlstrom treats storytelling as travelling through many media environments, not as a single platform effect. What counts as a persuasive narrative in one channel may fail in another, so claims about “the media” need to stay specific about where audiences actually encounter science.',
      'A rumor is unverified rather than necessarily false, and collapsing the two categories weakens any analysis of how corrections operate. Treating every unchecked claim as a lie makes it harder to study how uncertainty itself travels.',
      'The review labels a claim false while remaining deliberately neutral about whether those who shared it intended to deceive. Falsehood names the status of the content, not the moral character of every sharer. That distinction matters for both research and repair.',
    ],
    [
      'Audiences do not store isolated findings; they make sense of each result by fitting it into a narrative they already hold. Sense-making is the filter through which evidence becomes usable — or invisible.',
      'Because every narrative assigns value to outcomes, communicators should state which values a story endorses rather than leaving them implicit. Hidden value commitments travel inside plot choices as surely as numbers travel inside tables.',
      'Trust in a scientific message depends less on the phrasing of the claim than on the audience’s prior relationship with the messenger. Methodological care cannot fully substitute for a broken relationship with the speaker.',
      'Readers decide whether a finding is worth their attention before they ever evaluate whether it is well evidenced. Perceived worth is therefore a precondition for scrutiny, not a reward that arrives after scrutiny is complete.',
    ],
    [
      'Correction requires craft, because the accurate account must be at least as coherent and memorable as the falsehood it is meant to replace. Factual superiority alone does not guarantee tellability.',
      'The frame around a finding decides which aspects become salient without changing a single number. Dahlstrom’s discussion of narrative meaning treats framing as part of how audiences assign value, not as a cosmetic add-on to the evidence.',
      'A durable correction often needs more than a fact-check tag: it needs an alternative account that is as tellable as the inaccurate story it replaces. Dahlstrom’s review returns repeatedly to that competition between narratives, not only between claims and counters.',
      'Programmes that teach audiences how persuasive narratives work inoculate more durably than programmes that merely enumerate false claims. Media literacy here means noticing the move, not only memorising a blacklist.',
    ],
  ],
  'paper-social-media-harm': [
    [
      'This CHI study centres teenagers’ own accounts of social media harms rather than a checklist imposed from outside. Participants describe attentional pull, social pressure, and emotional cost in language that risk statistics rarely capture. The taxonomy of harms is allowed to emerge from the interviews.',
      'The CHI paper centres teens as informants describing felt harm on social media. Their accounts are evidence for design, but they are not offered as a statistically representative sample of all adolescents.',
      'Extended quotation gives voice to the reasoning behind each account instead of reducing it to a coded label. Voice here is a methodological commitment: the paper wants designers to hear how young people explain the injury, not only how researchers categorise it.',
      'The title quote — “Social Media Killed Our Generation” — captures a grief-like verdict some teens voiced about growing up inside the product. The authors treat that language as design-relevant testimony about lived cost, not as a clinical diagnosis.',
    ],
    [
      'Participants describe life inside recommendation feeds that rarely offer a clear stopping point. Infinite continuation is part of why sessions feel hard to end, and why harm is narrated as something the product does to attention.',
      'Participants treated likes as a running measure of standing, converting an ambiguous social signal into a public score. Quantified approval keeps score in view, so closing the app can feel like abandoning a contest still in progress.',
      'Low-effort gestures that keep a feed moving — a swipe or tap — make continuation cheap. Participants’ accounts of compulsion sit alongside design features that remove friction from “just one more.”',
      'Short-form video loops on TikTok and similar apps appear in how teens describe hard-to-stop watching — brief reels of content that keep arriving. Rapid succession keeps the next item arriving before a deliberate exit.',
    ],
    [
      'Felt harm shows up first as a diffuse sense of depletion after scrolling. Participants describe a foggy after-effect that is hard to put on a dashboard, yet they treat it as a real cost of being always reachable.',
      'Teens describe lingering moods and depletion after scrolling, not only momentary reactions inside the session. Felt after-effects are part of what the study treats as harm.',
      'Shame, when named, targets the self under an always-on audience. Deleting a post rarely undoes that felt exposure, which is why the paper treats emotion as design-relevant evidence.',
      'Anticipatory worry about how a post will be read can consume attention even when little reaction arrives. The study keeps that looping concern inside the catalogue of felt harms.',
    ],
    [
      'Peers become a measuring stick when a polished image of other people’s lives is always in view. Comparison intensifies because the camera’s choices are mistaken for a complete account of someone else’s day.',
      'An unreachable ideal is inferred from what the feed chooses to show. Idealised presentation sets a standard that everyday life cannot meet, and participants describe exhausting themselves against that standard.',
      'Self-worth follows visible counts until standing feels like something the interface is keeping score of. Worth becomes partly externalised into metrics the product surfaces by default.',
      'One post faces a mixed crowd of classmates, relatives, and strangers smashed into a single audience. That collapsed crowd changes what feels safe to say and what feels permanently exposed.',
    ],
    [
      'Repair, in this telling, begins with trust: young people already improvise protections when the product will not. A redesign that earns trust would absorb some of the cost of care instead of outsourcing it entirely to users.',
      'A usable limit that the system helps keep is more honest than a lecture about self-control. Limits that only exist as personal resolutions tend to lose to a feed that never ends.',
      'Redesign would make continuation effortful — a genuine pause instead of a bottomless next item. Pause is treated as a feature the architecture should provide, not a virtue users must invent alone.',
      'Adult oversight, when it appears, is often blunt or missing. The paper asks for adult responses calibrated to particular injuries rather than bans that ignore how the product actually recruits attention.',
    ],
  ],
  'paper-emotional-arousal': [
    [
      'Park and colleagues measure emotional arousal during narrative perception using ratings, text analysis of content, and pupil dilation — a bodily pulse of intensity while the story unfolds. Rising signals mark arousing moments that later tend to be remembered more faithfully.',
      'Emotional arousal leaves viewers more alert to narrative events as the brain shifts into a more integrated state — networks that usually work separately become more coordinated. That coordinated state predicts later recall fidelity.',
      'Highly arousing narrative moments — a sudden plot shock and other intense beats — are linked to stronger whole-brain cohesion in the fMRI analyses. Arousal here is scored for narrative events, then related to how well those events are recalled.',
      'Across datasets, peaks of arousal during the story align with periods of greater network integration. Those integrated periods help explain why emotionally charged stretches are recalled with higher fidelity.',
    ],
    [
      'Encoding a continuous story, rather than a list of isolated words, lets researchers tie memory to narrative structure. Story presentation is the experimental ecology that makes the mapping possible.',
      'What someone remembers can be lined up with a particular narrative event instead of a vague impression of the whole. Event-level alignment is the methodological heart of the design.',
      'Arousal appears to shape how experience is written into a lasting memory trace. The claim is not only that exciting moments get more attention in the second they occur, but that they leave a different mnemonic mark.',
      'Incoming input during arousing beats is coded differently than quieter stretches. Input at encoding is treated as part of the explanation for later fidelity of recall.',
    ],
    [
      'The proposed mechanism lives at the scale of the whole brain. During arousing moments, functional activity is redrawn as if the map of coupling had been briefly rewritten.',
      'Links among regions that are usually only loosely related start to behave more like one system. Stronger couplings are the network signature the authors associate with arousing narrative beats.',
      'The paper’s mechanism is graph-theoretic network integration — increased cohesion across functional modules — not a claim about EEG oscillatory waves. “Integration” names coordinated activity across large-scale networks during arousing narrative moments.',
      'Graph measures treat information exchange as more efficient when regions are more strongly interconnected. Those network-level paths of coupling mediate the link between emotional arousal and how faithfully an event is later recalled.',
    ],
    [
      'Across three independent fMRI datasets with movie and audio narratives, arousing moments appear to store more faithfully in free spoken recall. The advantage is tied to encoding-time network integration, not to a claim about overnight sleep consolidation.',
      'Emotionally arousing events tend to leave a vivid memory; Park et al. score recall fidelity against the narrative rather than relying on a simple gist/detail split. Higher arousal at encoding predicts richer, more accurate retellings.',
      'After watching or listening, participants recalled the narratives in their own words. Later free recall still tracked which moments had been more arousing during perception.',
      'Recall was evaluated with text analyses that compare spoken retellings to the narrative content. Those tests of fidelity, not forced-choice quizzes alone, carry the memory outcome in the mediation models.',
    ],
    [
      'Affective moods and arousal during perception are part of the encoding explanation: emotional intensity helps bind networks that support lasting narrative memory. Feeling is treated as mechanism, not as noise beside cognition.',
      'Emotion helps explain why some material lasts in memory while neighbouring stretches fade. Lasting advantage is linked to affect at the time of watching.',
      'An integrated brain state may support binding of event details with broader context — helping the brain weigh what matters in the ongoing story. The paper locates that prioritisation in whole-brain coordination during arousing moments.',
      'How a narrative moment feels is indexed with ratings and physiology, then linked to fMRI network metrics. Self-report and pupil measures corroborate arousal without replacing the neural account.',
    ],
  ],
  'paper-narrative-transport': [
    [
      'Transportation is the experience of being able to enter a narrative so fully that the immediate room recedes. Green treats that change as measurable attention and imagery, not as mysticism.',
      'Attention and imagery settle inside a story world rather than on the page as an object. The world of the text temporarily becomes the reference frame for what matters.',
      'A story that carries a reader assigns agency to the narrative — useful shorthand and a theoretical choice. Story here is the vehicle of absorption, not merely the object of evaluation.',
      'Green treats transportation as measurable focus: attention and imagery settle inside the story so the immediate surroundings fade. Reduced mind-wandering is part of that description, not camera optics.',
    ],
    [
      'Mental imagery — a vivid inner picture of place and action — is one component of transportation alongside attentional focus and emotional response. Green’s account is about reading and story worlds, not about cinema forcing a shared image.',
      'Imagery is more or less vivid rather than simply present or absent. Splitting a vividness scale at its median discards usable variance that the construct needs.',
      'A narrative that flows across scenes helps sustain the sense of being inside a continuous world. Interruptions that break absorption are the failure case Green’s construct is meant to contrast with mere liking.',
      'A plot that grips attention through interruptions is doing different work from a plot that is merely pleasant. Grip names the hold on attention that interruptions fail to break.',
    ],
    [
      'Identification means taking up a figure’s roles in imagination, not only finding the figure pleasant. Roles become temporarily shareable goals.',
      'Treating an actor in the tale as someone whose goals start to feel like one’s own goes beyond spectatorship. Actor here means character-as-agent, not only performer.',
      'One-way parasocial bonds can grow without full identification. Bonds of that kind are real and still weaker than taking a figure as a guide for one’s own aims.',
      'Treating a character as a model is a stronger claim than merely having liked them. Model status is a rung Green’s framework keeps separate from mild preference.',
    ],
    [
      'Once transported, people generate fewer counterarguments, so a narrative can shift attitudes without looking like a debate. The shift is a side-effect of absorption.',
      'Effects are bounded by what the reader already holds dear, including questions of value. Value commitments are not dissolved by transportation; they constrain it.',
      'A tale can earn provisional trust while the guards of argument are down. Trust here is provisional and narrative-earned, not a permanent conversion of identity.',
      'Transportation can lead people to adopt conclusions consistent with the tale. Adopted beliefs still meet resistance when they collide with a settled identity creed.',
    ],
    [
      'Researchers measure the state with a validated scale whose items ask about being lost in the text. The scale is what makes the construct portable across studies.',
      'Scale items ask about absorption, imagery, and attentional pull rather than about liking alone. Item content is part of what the score means.',
      'Transportation is typically measured with a multi-item scale whose answers form a composite score. That score can then be set beside persuasion and enjoyment outcomes across studies.',
      'Statistical tests then set that composite beside persuasion outcomes. Tests are how the literature shows when narrative effects depend on absorption rather than on plot presence alone.',
    ],
  ],
  'paper-nature-exposure': [
    [
      'Nature-exposure research asks what contact with green surroundings does for health, while warning that the label covers very different places. Green is a heading that can hide more variation than it reveals.',
      'Parks and street plantings are not interchangeable treatments. Parks are one exposure among many, and pooling them with remnant woodland makes comparisons look neater than the intervention really is.',
      'Street trees and canopy cover are often packed into the same evidence table as wilder settings. Trees in a residential street are not the same exposure as a forest stand.',
      'A fresh outdoor hour is often treated as a dose, yet freshness of air and novelty of setting are not identical mechanisms. Fresh contact still needs a named place and duration.',
    ],
    [
      'The nature-exposure literature Marvier and colleagues survey links outdoor contact to wellbeing outcomes that can include heart-rate and stress markers as well as self-reported calm. Heart measures sit beside feeling measures without being interchangeable.',
      'Marvier et al. stress that most nature-exposure studies are observational and that many experiments use brief indoor or virtual doses — so claims about sleep or other single endpoints should stay cautious. They treat the overall pattern as promising but uneven, and warn against overselling any one outcome.',
      'Improved moods after outdoor time are among the more commonly claimed associations in that broader literature. Moods are often self-reported, which reviews flag when weighing strength of evidence.',
      'A walk that calms is encouraging without being uniform across methods. Calm is an outcome people recognise; the reviews refuse to turn every calming walk into a clinical guarantee.',
    ],
    [
      'Implementation needs clearer doses: how much contact, how often, and of what kind. Dose language forces specificity that popular writing often skips.',
      'Counting hours is a start, but clock time alone does not specify the setting. Hours without place remain a weak unit for policy.',
      'A deliberate visit is not the same exposure as living near a patch of grass. Visit names intentional contact rather than passive proximity.',
      'Whether a particular residential space counts should be stated up front. Space is the unit planners can act on; vague “nature” is not.',
    ],
    [
      'Causal proof is hard because people are not randomly assigned to neighbourhoods. Proof language should stay scarce where most designs are observational.',
      'A randomised trial of greening exists here and there but remains rare. Trial evidence is precious precisely because it is uncommon in this literature.',
      'The scope of what can be inferred should be reported rather than smoothed away. Scope includes geography, climate, and who was studied.',
      'Study quality varies, and those differences belong in the summary a planner reads. Study-level honesty is part of not overselling outdoor-contact benefits.',
    ],
    [
      'Marvier and colleagues argue that nature-exposure findings must reach zoning rules and municipal practice, not only demonstration parks. Implementation research needs evidence at the grain of decisions planners actually make.',
      'Municipal plans decide who can walk to vegetation in the first place. Plans translate research into street widths, setbacks, and maintenance schedules.',
      'Urban form decides access before any individual chooses a walk. Urban structure is therefore part of the exposure pathway. If canopy is only available in wealthy districts, average “nature contact” statistics will mislead planners.',
      'Lasting maintenance funds determine whether a planted street survives the next budget cycle. Funds are the difference between a demonstration and a durable intervention.',
    ],
  ],
  'paper-helical-design': [
    [
      'This PNAS study asks how achiral building blocks can screw into helices without a handed field imposed by hand. Soft discs stand in for atoms so geometry can be tested before synthesis.',
      'Soft discs and related shapes are coarse-grained stand-ins, letting the design problem be simulated at a manageable scale. Discs are tools for asking geometric questions early.',
      'A particle’s shape sets whether stacking prefers a straight column or a screw. Shape is not decoration; it is a control parameter of assembly.',
      'In Chakrabarti and colleagues’ design study, the angle between interaction sites — together with competing length scales — helps decide whether packing forms a straight column or a helix. Geometry, not camera craft, is the control parameter.',
    ],
    [
      'Helical geometry is a target: success is a structure that can be measured, not a family resemblance in a rendering. Helix here means a claim with metrics.',
      'A controlled twist accumulated along the structure can be compared across designs without arguing about beauty. Twist is an operational outcome.',
      'Pitch is among the metrics that make helicity comparable across runs. Pitch turns an aesthetic word into a number a table can hold.',
      'The number of turns, together with pitch, anchors what the authors mean by a successful screw. Turns are counted, not gestured at.',
    ],
    [
      'A deep basin corresponds to a configuration the system falls into and stays in. Basin language explains why some geometries assemble and others stall.',
      'Energy-landscape language asks whether connecting paths to the intended helix are accessible. A structure can be favourable overall and still hard to reach if every route is blocked by barriers.',
      'A downhill slope can funnel particles toward the designed state. Slope is how the landscape helps or hinders discovery of the target.',
      'A structure can be the global lowest state and still be hard to find if nearby traps intervene. State accessibility is local as well as global.',
    ],
    [
      'Self-assembly guidance emphasises reversible bonds and packing preferences rather than a single heroic snapshot. Bonds that can rearrange allow order to heal.',
      'Long-range order is the test of whether a packing pattern has really propagated through the assembly. A pretty local cluster is not enough if the same interactions fail to organise at larger scale.',
      'Design rules must work across repeated simulation runs, not only in one lucky trajectory. Reporting the full set of morphologies — and how often each appears — is part of making the claim reproducible.',
      'Yield across hundreds of independent runs, with the denominator reported, is part of the claim. Yield without attempts is uninterpretable. Reporting only the prettiest run hides how often the same interactions produce something else.',
    ],
    [
      'Hollow tubes are neighbouring targets in the broader design literature; here the demonstrated family is helical strands and columns. Tubes mark an adjacent design goal.',
      'Closed rings are likewise neighbouring targets rather than the main demonstration. Rings help locate this result on a larger map of architectures.',
      'Transfer across cluster sizes is the point of tuning geometry to the relevant scale. Scale is chosen so the same logic could be rebuilt in another material.',
      'The contribution is novel insofar as the screw emerges from particle geometry and interaction design, not from imposing chirality as an extra field. Novel names the method, not a marketing claim.',
    ],
  ],
  'paper-hollywood-diversity': [
    [
      'Large-scale analysis of Hollywood films turns cultural arguments about who appears into counts. Films become a corpus a table can hold.',
      'Bamman and colleagues turn on-screen presence into counts of roles and people detected across a large film corpus. A role tallied in facetime is evidence of visibility, not by itself a theory of industry power.',
      'Casts are reconstructed from face tracks matched to credits. Cast-level tallies are how representation becomes comparable across years. Without a reproducible cast list, claims about who appears cannot be checked against another year’s release slate.',
      'Patterns still differ by genre, so a film-level average can hide a crowd of extras in one sequence and a monologue in another. Genre is a sampling choice with consequences.',
    ],
    [
      'A classification model matches face tracks to cast photos. Model performance is part of the measurement story, not a black box behind the percentages.',
      'A count is only a measurement once the detection rule is stated. Count without rule is a number looking for a meaning.',
      'Facetime is visual; what occupies each frame leaks into later comparisons. Frame sampling is interpretation relocated into automation.',
      'Every label has a limit, and that limit belongs next to the percentage. Label error rates that differ by subgroup can themselves produce bias.',
    ],
    [
      'Earlier manual studies often counted dialogue words and speaking time. This computational pipeline instead measures face time, which the authors treat as correlated with those older speech proxies rather than identical to them.',
      'Spoken lines and speaking time were the older manual currency of prominence. Lines remind readers that presence on screen is not identical to having the floor.',
      'Who gets to speak, and for how long, remains the interpretive question even when the measured channel is visual. Speak names the underlying cultural stake.',
      'Who gets a share of time is evidence; it is not already a theory of the studio system. Share is a distributional fact that still needs interpretation.',
    ],
    [
      'Representation differs for women, and a gain on one axis can sit beside stagnation on another. Women are not a single number that can stand for the whole pattern.',
      'It also differs across races, and country-specific categories limit comparison with studies that use other systems. Races here are constructed labels, used carefully.',
      'Age bands such as young versus older visibility are not the main axis of this Hollywood corpus analysis. The paper’s headline findings concern rising diversity in who appears, especially after about 2010, along other demographic breakdowns.',
      'Older-character visibility is left largely to other studies; this work’s tables emphasise faces, casts, and group representation over the life course. Naming that limit keeps the computational claim from overreaching.',
    ],
    [
      'Across years the data show a rising diversity trend, with larger movement after about 2010. Trend is a trajectory, not a finished destination.',
      'Year-by-year tables make clear that change is compatible with stretches of modest movement. Years keep the reader from mistaking a headline decade for a straight line.',
      'A clear shift in who appears can sit beside periods in which progress is slow. Shift names change without promising constant acceleration.',
      'Progress sometimes slows even as cumulative gains remain real. Gains need denominators; without them a small starting fraction can make modest movement look historic.',
    ],
  ],
  'paper-cinematic-tech': [
    [
      'Camera language treats shots as the basic unit of cinematic meaning. Shots are already doing narrative work before anyone speaks.',
      'Angle cues power and attention, and it can be described without guessing a director’s private intent. Angle is readable form.',
      'Focus steers where the eye may rest and what falls away. Focus is selection enacted optically.',
      'What the frame includes or cuts away tells the viewer where to look. Frame edges are claims, not leftovers.',
    ],
    [
      'Light sets mood independently of plot, which is why two cuts of the same dialogue can feel like different genres. Light is measurable craft.',
      'Color grade and palette choices replace each viewer’s private expectation with a shared atmosphere. Color is not only adjective; it is decision.',
      'Familiar colour tones are often taught as craft shorthand — warm reds with danger or passion, cool blues with sadness — while remaining conventions rather than laws. The essay describes those associations as tools viewers already recognise.',
      'Glare and brightness steer attention before symbolism is layered on. Glare can command the eye prior to meaning. A blown highlight can pull the eye before colour symbolism has time to operate.',
    ],
    [
      'Continuity edits and the way a cut paces urgency both shape how time feels. Edits are joins that carry claims.',
      'Editing rhythm paces urgency; a cut can hurry or linger without changing a line of dialogue. Pace is felt before it is analysed.',
      'Narrative beats decide whether a reveal lands as surprise or as dread. Beats are the pulse of presentation. Miss the beat and the audience knows too early or too late for the intended effect.',
      'Presentation order decides what the audience knows when. Order is information design in time.',
    ],
    [
      'Sound carries emotional information that picture-only analysis misses. Sound is a first-class channel of meaning. Ignoring the soundtrack leaves half of the emotional architecture of a sequence undescribed.',
      'Music can reverse how a scene reads even when the image stays fixed. Music is authorship sitting beside the picture.',
      'A film score carries emotional information the image alone does not fix. Craft essays on cinematic technique treat music and underscore as structured choices that can reverse how a scene feels.',
      'Quiet is a first-class formal material, not an accident of recording. Quiet can be as intentional as a close-up. A sudden drop to silence can carry as much force as a chord.',
    ],
    [
      'The essay links formal choices to audience views of a sequence rather than to critics’ metaphors alone. Views are the test of whether craft landed.',
      'Opening palettes set moods that linger, which is why they are not disposable decoration. Moods outlast the shot that established them.',
      'Being moved still requires that viewers first grasp the situation. Grasp is the cognitive door through which feeling arrives. Without that understanding, tears or tension have nothing coherent to attach to.',
      'Formal devices work through understanding, not around it; that is how viewers are moved. Moved names affect that follows comprehension.',
    ],
  ],
  'paper-film-adapt': [
    [
      'Adaptation may start from a novel whose density will not survive contact with a clock. Novel sources force structural cuts, not merely tasteful ones.',
      'Other source texts — plays, essays, cycles — likewise lose digression under runtime pressure. Texts arrive as systems that cinema must rebuild.',
      'Only a fraction of the original words can appear on screen. Words are rationed by time as much as by taste.',
      'Books are not automatically the standard against which a film should be judged. Books and films are different systems sharing material.',
    ],
    [
      'What an adaptation trims often reveals its priorities more clearly than what it keeps. Trims are a reading of the source under pressure.',
      'What it keeps must carry themes that once had more room. Keeps are load-bearing choices under compression. Retention under a runtime budget is therefore as interpretive as deletion.',
      'A scene may be invented to replace a long interior passage. Scene invention is adaptation as rewriting, not as copying.',
      'Several episodes may merge into one confrontation. Merge is how parallel action becomes a single cinematic beat. Compression of that kind changes who confronts whom, and when the audience is allowed to know.',
    ],
    [
      'An image replaces each reader’s private picture with one shared version. Image is a forced public visualisation.',
      'A color grade further specifies atmosphere the page left open. Color on screen is a commitment the novel could defer.',
      'Exchanged looks specify social relations that writing could leave implied. Looks are dialogue without speech. A glance across a room can replace a paragraph of interior monologue once the camera is allowed to hold it.',
      'How confrontations are staged on a kitchen stage, a courtroom stage, or a roadside stage — who stands, who sits, who leaves — constitutes a reading of the relationship. Stagecraft is interpretation.',
    ],
    [
      'In adaptation, a score is usually invented rather than lifted from the page. Music becomes new authorship sitting beside the source text, shaping meaning the novel never fixed in sound.',
      'A particular voice can reverse how identical lines feel once performed. Voice is where so-called fidelity is often least literal.',
      'Tones in performance are where adaptation is frequently most powerful. Tones turn shared text into divergent meaning. The same line, spoken colder or warmer, can reverse the moral centre of a scene.',
      'A recurring musical theme can do work that a repeated chapter title once did. Theme is structural memory in sound.',
    ],
    [
      'A thematic shift can be the point of the new version, not a leak from the source. Shift is sometimes the adaptation’s argument.',
      'A change in period value can likewise be intentional redesign. Value commitments travel with setting and costume as surely as with dialogue.',
      'A remix of other films can create coherence a checklist of retained scenes will miss. Remix is lineage, not theft by default.',
      'Worth that a retention checklist misses still has to be earned by the new work’s coherence. Worth is judged in the adaptation as a work, not as a receipt.',
    ],
  ],
  'paper-mind-the-gap': [
    [
      'Kollmuss and Agyeman open on the gap between environmental knowledge or awareness and pro-environmental behaviour — the chasm between knowing and doing that their review maps. Hundreds of studies have not produced one definitive diagram of why concern so often stops short of action; their article surveys influential frameworks and barriers.',
      'Pro-environmental deeds are defined as behaviour that seeks to minimise harm — a stricter test than self-reported concern. Deeds, not attitudes alone, are the outcome of interest.',
      'Being aware of a problem is treated as part of the puzzle, not as the solution. Aware knowledge without supporting conditions often stops short of conduct.',
      'Early linear models that treated information as sufficient were soon shown to be wrong. Wrong deficit models still haunt campaigns that behave as if a fact sheet will enlighten a routine.',
    ],
    [
      'Ajzen and Fishbein put social norms beside attitude as shapers of intention. Norms are not optional colour; they are predictors.',
      'Hines and colleagues add locus of control: people who believe their own behaviour can matter are more likely to try. Locus is a psychological condition of action.',
      'Blake adds that a lack of trust in government can freeze prescribed action. Trust failures become external barriers even when motives are present.',
      'In the theory of planned behaviour, attitudes shape behavioural plans — intentions — rather than the deed directly. Plans mediate; they do not guarantee.',
    ],
    [
      'Diekmann and Preisendörfer treat costs as time and effort as well as money. Costs explain why recycling can track attitude while flying less does not.',
      'Fuel price and related energy costs can delay conservation even among the already convinced — Kollmuss and Agyeman note how cheap heating oil once undercut efficiency. Price is an external constraint, not a measure of caring.',
      'Public transportation — buses and related services — only supports greener choices where the service actually exists. Kollmuss and Agyeman treat such infrastructure as an external constraint alongside cost, time, and institutional trust.',
      'External conditions such as collection rules and recycling facilities decide whether motives can become routines. Infrastructure and institutions are treated as conditions of possibility, not as optional extras to motivation.',
    ],
    [
      'Environmental value commitments shape intrinsic motivation, yet they are often covered by more immediate selective motives. Value is real and still frequently outranked.',
      'Guilt can be relieved by blaming industry rather than by changing a routine. Guilt without a usable path becomes a reason to look away.',
      'Fears can support action, or, paired with helplessness, collapse into apathy. Fears are double-edged in the diagram. Kollmuss and Agyeman therefore place fear beside other internal motives rather than treating it as a simple spur to green action.',
      'Old habit patterns are the largest barrier in their diagram; a new one has to be practised until it replaces the old. Habit is structural, not merely weak will.',
    ],
    [
      'The article is written so that people who teach environmental education can see the broader research. Teach names the primary audience for the review.',
      'A shift in daily behaviour is the criterion of success, and information alone has repeatedly failed to deliver it. Shift is the outcome the field keeps missing.',
      'Personality trait differences are named as influences left outside the diagram. Trait variation is acknowledged without being modelled in full.',
      'Knowledge, values, attitudes, and feeling blend into what the authors call pro-environmental consciousness. Blend is how internal factors co-constitute a disposition rather than acting alone.',
    ],
  ],
  ...REPUBLIC_CHAPTER_EXCERPTS,
};

export interface ChapterPeerExample {
  word: string;
  concept: string;
  sentence: string;
}

export function getChapterExcerpt(
  paperId: string | undefined,
  chapterIndex: number | undefined,
  wordInPaperIndex?: number
): string | undefined {
  if (!paperId || !chapterIndex) return undefined;
  const chapterParas = PAPER_CHAPTER_EXCERPTS[paperId]?.[chapterIndex - 1];
  if (!chapterParas || chapterParas.length === 0) return undefined;
  if (!wordInPaperIndex) return chapterParas[0];
  const slotInChapter = (wordInPaperIndex - 1) % WORDS_PER_CHAPTER;
  const paraIndex = Math.min(chapterParas.length - 1, slotInChapter);
  return chapterParas[paraIndex];
}

function wordBoundaryRegex(word: string): RegExp {
  return new RegExp(`\\b${word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
}

/** Exact keyword plus common inflections (claims, staged, imagery, path, tonal). */
function formsOfKeyword(word: string): string[] {
  const w = word.trim().toLowerCase();
  if (w.length < 2) return [];
  const set = new Set<string>([w]);
  const stem = w.endsWith('s') && w.length > 3 ? w.slice(0, -1) : w;
  set.add(stem);
  set.add(stem + 's');
  set.add(stem + 'es');
  if (stem.endsWith('e')) {
    set.add(stem + 'd');
    set.add(stem.slice(0, -1) + 'ing');
    set.add(stem.slice(0, -1) + 'al');
  } else {
    set.add(stem + 'ed');
    set.add(stem + 'ing');
    set.add(stem + 'al');
  }
  set.add(stem + 'ry');
  set.add(stem + 'ery');
  return [...set].sort((a, b) => b.length - a.length);
}

function firstFormMatch(text: string, word: string): { index: number; length: number } | null {
  for (const form of formsOfKeyword(word)) {
    const m = wordBoundaryRegex(form).exec(text);
    if (m) return { index: m.index, length: m[0].length };
  }
  return null;
}

function tidyHintClause(text: string): string {
  let slice = text.trim();
  slice = slice.replace(/^(and|or|yet|while|whereas|then|by|that|which)\s+/i, '');
  slice = slice.replace(/^[,;:—.–]+\s*/, '');
  slice = slice.replace(/[,;:—.–]+\s*$/, '');
  const hanging = /^(a|an|the|to|of|in|on|for|as|by|at|and|or|that|which|with|from|into|than|even)$/i;
  const words = slice.split(/\s+/);
  while (words.length > 4 && hanging.test(words[words.length - 1].replace(/[^a-z]/gi, ''))) {
    words.pop();
  }
  slice = words.join(' ');
  if (!slice) return text.trim();
  slice = slice.charAt(0).toUpperCase() + slice.slice(1);
  if (!/[.!?]$/.test(slice)) slice += '.';
  return slice;
}

/** Cut the sentence near the middle so the hint never gives the whole quote away. */
function splitNearMid(sentence: string): { first: string; last: string } {
  const mid = sentence.length / 2;
  const from = Math.floor(sentence.length * 0.25);
  const to = Math.ceil(sentence.length * 0.78);
  const window = sentence.slice(from, to).toLowerCase();
  const needles = [', ', '; ', ': ', ' — ', ' – ', ' and ', ' or ', ' while ', ' whereas ', ' '];

  let bestAt = -1;
  let bestLen = 1;
  let bestDist = Infinity;
  for (const needle of needles) {
    const n = needle.toLowerCase();
    let idx = 0;
    while (idx < window.length) {
      const at = window.indexOf(n, idx);
      if (at < 0) break;
      const dist = Math.abs(from + at + n.length / 2 - mid) - (needle === ' ' ? 0 : 22);
      if (dist < bestDist) {
        bestDist = dist;
        bestAt = from + at;
        bestLen = needle.length;
      }
      idx = at + 1;
    }
  }
  if (bestAt < 0) {
    const cut = sentence.lastIndexOf(' ', Math.floor(mid));
    bestAt = cut > 0 ? cut : Math.floor(mid);
    bestLen = 1;
  }
  return {
    first: tidyHintClause(sentence.slice(0, bestAt)),
    last: tidyHintClause(sentence.slice(bestAt + bestLen)),
  };
}

/** First half if the word is there, otherwise last half — never the full sentence. */
function hintHalf(sentence: string, word: string): string {
  const { first, last } = splitNearMid(sentence);
  if (firstFormMatch(first, word)) return first;
  if (firstFormMatch(last, word)) return last;
  return first;
}

/**
 * Hint copy: first or last half of the success-popup sentence,
 * with only this word blanked so the rest stays for solving.
 */
export function getPaperHintSentence(discovery: {
  word: string;
  academicWriting?: { exemplarSentence: string };
}): string | undefined {
  const source = discovery.academicWriting?.exemplarSentence?.trim();
  if (!source) return undefined;
  const half = hintHalf(source, discovery.word);
  return redactKeywords(half, formsOfKeyword(discovery.word));
}

/**
 * Peer examples for other words in the same chapter.
 * Only includes words the player has already solved, so unsolved keywords stay hidden.
 */
export function getChapterPeerExamples(
  paperId: string | undefined,
  chapterIndex: number | undefined,
  excludeWord: string,
  solvedWordKeys: string[] = [],
  limit = 4
): ChapterPeerExample[] {
  if (!paperId || !chapterIndex) return [];
  const words = getSelectedPaperWords(paperId);
  if (!words.length) return [];

  const start = (chapterIndex - 1) * WORDS_PER_CHAPTER;
  const chunk = words.slice(start, start + WORDS_PER_CHAPTER);
  const solved = new Set(solvedWordKeys);

  // Map catalogue order → discovery keys via getWordsForPaper
  const paperDiscoveries = getWordsForPaper(paperId);
  const chapterDiscoveries = paperDiscoveries.filter(d => d.chapterIndex === chapterIndex);

  return chunk
    .filter(entry => entry.word !== excludeWord)
    .filter(entry => {
      const discovery = chapterDiscoveries.find(d => d.word === entry.word);
      if (!discovery) return false;
      return solved.has(`${discovery.levelNumber}-${discovery.wordIndex}`);
    })
    .slice(0, limit)
    .map(entry => ({
      word: entry.word,
      concept: entry.academicWriting.concept,
      sentence: entry.academicWriting.exemplarSentence,
    }));
}

/** True when every keyword in this chapter has been solved. */
export function isChapterFullySolved(
  paperId: string | undefined,
  chapterIndex: number | undefined,
  solvedWordKeys: string[]
): boolean {
  if (!paperId || !chapterIndex) return false;
  const chapterDiscoveries = getWordsForPaper(paperId).filter(d => d.chapterIndex === chapterIndex);
  if (chapterDiscoveries.length === 0) return false;
  return chapterDiscoveries.every(d =>
    solvedWordKeys.includes(`${d.levelNumber}-${d.wordIndex}`)
  );
}
