# NuoRite Clickable Ritual Prototypes

## Purpose

This document defines the first three clickable Web MVP rituals. Each prototype should be complete enough to test comprehension, emotional pull, completion rate, and payment intent.

Technical principle:

- No account required.
- Mobile-first.
- Local storage is enough for first version.
- No real payment in MVP.
- Fake-door unlock buttons can measure intent.

## Shared Flow

Every rite uses the same seven-step skeleton.

1. Entry
2. Recipient
3. Situation
4. Disturbance
5. Guardian
6. Action
7. Closing

Shared conversion points:

- Start rite.
- Complete rite.
- Save charm.
- Unlock deeper rite.
- Join waitlist.

Shared recipient choices:

- Myself
- My child
- My partner
- My parent
- My family
- My home
- Someone far away

Shared disclaimer microcopy:

> A symbolic ritual for reflection and calm. Not medical advice, fortune-telling, or a guarantee.

## Prototype 1: Night Fire Ritual

### User Promise

> Light a small night fire for a restless mind, bad dreams, or someone you love.

### Primary Use Cases

- User is anxious before sleep.
- User worries about a child, partner, or parent.
- User wants a small calming ritual at night.

### Flow

#### 1. Entry

Screen:

- Dark mountain/hearth background.
- Small unlit ember.
- CTA: `Light the Night Fire`

Copy:

> The night is not empty. Begin with a small fire.

#### 2. Recipient

Question:

> Who is this fire for?

Options:

- Myself
- My child
- My partner
- My parent
- Someone far away

#### 3. Situation

Question:

> What brings you to the fire?

Options:

- Restless thoughts
- Bad dreams
- Worry for someone
- Heavy heart
- I cannot let the day go

#### 4. Disturbance

Map situation to disturbance:

- Restless thoughts -> scattered
- Bad dreams -> fearful
- Worry for someone -> thin
- Heavy heart -> heavy
- Cannot let the day go -> blocked

Display:

> Tonight's disturbance feels [scattered/heavy/fearful/thin/blocked].

#### 5. Guardian

Default guardian:

- Hearth fire

Optional secondary:

- Night lamp
- Home circle
- Quiet mask

Copy:

> Call the hearth fire. It does not chase the night. It keeps a center inside it.

#### 6. Action

Interaction:

- User presses and holds ember for 3 seconds.
- Ember lights gradually.

Instruction:

> Hold the ember until the fire wakes.

#### 7. Intention

Prompt:

> Place one thought beside the fire.

Input placeholder:

> Tonight, I ask for...

#### 8. Closing

Generated output:

- Blessing line.
- Practical step.
- Small charm image or symbol.

Example blessing:

> May this fire keep a quiet place for your heart.

Practical step:

> Put the phone down for ten minutes after this rite.

Return:

> Return tomorrow night to thank the fire or light it again.

Conversion:

- `Save Night Charm`
- `Unlock Deeper Sleep Rite - $2.99`
- `Join Waitlist`

### Visual Notes

- Ember pulse.
- Charcoal background.
- Soft fire audio optional.
- No frightening faces.

## Prototype 2: Mountain Protection Charm

### User Promise

> Create a symbolic protection charm before a difficult day, journey, conflict, or for someone you love.

### Primary Use Cases

- User wants protection before work, exam, travel, conflict.
- User worries about a family member leaving home.
- User wants a shareable/savable charm.

### Flow

#### 1. Entry

Screen:

- Mountain gate or abstract threshold.
- Empty charm outline.

CTA:

> Create a Charm

Copy:

> Before the road begins, mark the boundary.

#### 2. Recipient

Question:

> Who should this charm guard?

Options:

- Myself
- My child
- My partner
- My parent
- Someone traveling

#### 3. Situation

Question:

> What is ahead?

Options:

- A difficult day
- A journey
- An exam or interview
- A conflict
- A period of uncertainty

#### 4. Disturbance

Map situation to disturbance:

- Difficult day -> thin
- Journey -> fearful
- Exam/interview -> scattered
- Conflict -> noisy
- Uncertainty -> blocked

Display:

> The road carries [thin/fearful/scattered/noisy/blocked] air.

#### 5. Guardian

Guardian choices:

- Mountain
- Threshold gate
- Red thread
- Drum

Copy:

> Choose what will stand at the edge.

#### 6. Action

Interaction:

- User taps four corners of charm to seal them.
- Each corner lights in muted red or bronze.

Instruction:

> Seal the four corners. Let the charm know its boundary.

#### 7. Intention

Prompt:

> Name the protection.

Input placeholder:

> May this day be steady...

#### 8. Closing

Generated charm:

- Base shape: gate/circle.
- Guardian center: mountain/gate/thread/drum.
- Recipient accent.
- Disturbance edge marks.

Example blessing:

> May the road be steady and the boundary hold.

Practical step:

> Before leaving, pause at the door and take one slow breath.

Return:

> Return when the day has passed, and close the charm with thanks.

Conversion:

- `Save Charm`
- `Save High-Resolution Charm - $1.99`
- `Unlock Deeper Protection Rite - $2.99`

### Visual Notes

- Most shareable prototype.
- Charm must feel original and rule-based.
- Avoid real talisman text.

## Prototype 3: Cleansing the Bad Air

### User Promise

> Clear a heavy room, tense mood, or difficult day through symbolic light, sound, and closing.

### Primary Use Cases

- User feels a room is heavy.
- User had a conflict.
- User wants to reset the home atmosphere.
- User wants a family/home ritual.

### Flow

#### 1. Entry

Screen:

- Dark room abstraction.
- Four dim corners.
- Bell or soft light at bottom.

CTA:

> Begin Cleansing

Copy:

> A room can carry what was left unfinished. Begin by finding the corners.

#### 2. Recipient

Question:

> What space is this rite for?

Options:

- Myself
- My room
- My home
- My family
- Someone's home far away

#### 3. Situation

Question:

> What feels heavy?

Options:

- The room feels dense
- There was conflict
- The day felt unlucky
- The home feels cold
- I want a clean beginning

#### 4. Disturbance

Map situation to disturbance:

- Dense room -> heavy
- Conflict -> noisy
- Unlucky day -> blocked
- Cold home -> cold
- Clean beginning -> scattered

Display:

> The air feels [heavy/noisy/blocked/cold/scattered].

#### 5. Guardian

Guardian choices:

- Bell
- Hearth fire
- Water well
- Home circle

Copy:

> Choose what will clear the air.

#### 6. Action

Interaction:

- User drags a light across four corners.
- Dark particles fade.
- Optional bell tap at end.

Instruction:

> Sweep the light through each corner.

Second instruction:

> Ring once to close what has been cleared.

#### 7. Intention

Prompt:

> What should leave this space?

Input placeholder:

> Let this room release...

#### 8. Closing

Example blessing:

> May the heavy air pass, and may this home remember warmth.

Practical step:

> Open a window if you can, even for a moment.

Return:

> Return after sunset to close the room with thanks.

Conversion:

- `Save Cleansing Record`
- `Unlock Full Home Rite - $2.99`
- `Join Waitlist`

### Visual Notes

- Avoid ghost-cleaning game feeling.
- Make the action slow and intentional.
- Space should become warmer, not flashy.

## MVP Analytics Events

Track minimally:

- page_view
- rite_started
- recipient_selected
- situation_selected
- action_completed
- intention_submitted
- rite_completed
- charm_saved
- fake_payment_clicked
- waitlist_submitted

Event properties:

- rite_type
- recipient
- situation
- disturbance
- guardian
- fake_payment_product

## MVP Data Storage

Local storage:

- last rite completed.
- saved charm data.
- intention text, if user chooses to save.
- return date.

Waitlist:

- email.
- selected interest.
- optional note.

No sensitive family details should be required.

## Development Priority

Build order:

1. Landing page.
2. Shared rite shell.
3. Night Fire Ritual.
4. Mountain Protection Charm.
5. Cleansing the Bad Air.
6. Fake-door payment buttons.
7. Waitlist form.
8. Basic analytics.

## Acceptance Criteria

Each prototype is ready when:

- It can be completed in under 2 minutes.
- It works on mobile.
- It supports self and family recipient choices.
- It produces a closing blessing and practical step.
- It has one fake-door payment CTA.
- It includes the symbolic disclaimer.
- It does not use prohibited claims or copied sacred imagery.
